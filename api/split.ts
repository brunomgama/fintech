import { supabase } from "@/lib/supabase";

// --- TYPES ---

export interface GroupMember {
  id: string;
  name: string;
  avatar_initials: string;
  user_id?: string;
}

export interface Group {
  id: string;
  name: string;
  icon: string;
  color: string;
  group_members?: GroupMember[]; 
  my_balance?: number; 
}

export interface Balance {
  member_id: string;
  name: string;
  initials: string;
  amount: number; // Positive = They owe you. Negative = You owe them.
}

export interface Expense {
    id: string;
    title: string;
    amount: number;
    paid_by: string;
    created_at: string;
    payer_name?: string;
  }

// --- API FUNCTIONS ---

// 1. FETCH GROUPS with Members
export const fetchGroups = async (userId: string) => {
  const { data, error } = await supabase
    .from('groups')
    .select(`
      *,
      group_members ( id, name, avatar_initials, user_id )
    `)
    // This fetches groups created by the user. 
    // If you implemented RLS that allows viewing groups you didn't create but are a member of,
    // you might remove this filter later.
    .eq('created_by', userId);

  if (error) throw error;
  
  return data as Group[];
};

// 2. FETCH BALANCES for a Specific Group
export const fetchGroupBalances = async (groupId: string, currentMemberId: string) => {
  // A. Get all expenses in this group with payer details and shares
  const { data: expenses, error: e1 } = await supabase
    .from('split_expenses')
    .select(`
      id, amount, paid_by, title,
      paid_member:group_members!paid_by(id, name),
      shares:expense_shares(member_id, owed_amount, is_paid)
    `)
    .eq('group_id', groupId);

  if (e1) throw e1;
  if (!expenses) return [];

  // B. Calculate Net Balances relative to YOU
  let balances: Record<string, number> = {};

  expenses.forEach(exp => {
    const youPaid = exp.paid_by === currentMemberId;

    exp.shares.forEach((share: any) => {
      if (share.is_paid) return; // Ignore settled debts

      if (youPaid) {
        // Case 1: You paid, so this person owes you (Positive)
        if (share.member_id !== currentMemberId) {
            balances[share.member_id] = (balances[share.member_id] || 0) + share.owed_amount;
        }
      } else {
        // Case 2: Someone else paid, and you are involved
        if (share.member_id === currentMemberId) {
            // You share the cost, so you owe the payer (Negative)
            const payerId = exp.paid_by;
            balances[payerId] = (balances[payerId] || 0) - share.owed_amount;
        }
      }
    });
  });

  // C. Fetch Details for Members involved in debts
  const memberIds = Object.keys(balances);
  if (memberIds.length === 0) return [];

  const { data: members, error: e2 } = await supabase
    .from('group_members')
    .select('*')
    .in('id', memberIds);

  if (e2) throw e2;
  
  // D. Return combined data
  return members?.map(m => ({
      member_id: m.id,
      name: m.name,
      initials: m.avatar_initials,
      amount: balances[m.id]
  })) || [];
};

// 3. CREATE GROUP (Helper)
export const createGroup = async (userId: string, name: string, members: string[]) => {
    // A. Create Group Record
    const { data: group, error } = await supabase.from('groups').insert({
        name, 
        created_by: userId, 
        icon: 'airplane', // Default Icon
        color: 'bg-black' // Default Color
    }).select().single();
    
    if(error) throw error;

    // B. Add "You" (Creator)
    await supabase.from('group_members').insert({
        group_id: group.id, 
        user_id: userId, 
        name: 'You', 
        avatar_initials: 'ME'
    });

    // C. Add Friends (Virtual Members)
    const friendRecords = members.map(friendName => ({
        group_id: group.id, 
        name: friendName, 
        avatar_initials: friendName.substring(0,2).toUpperCase()
    }));
    
    if(friendRecords.length > 0) {
        await supabase.from('group_members').insert(friendRecords);
    }
    
    return group;
};

// 4. FETCH EXPENSE HISTORY
export const fetchGroupExpenses = async (groupId: string) => {
    const { data, error } = await supabase
      .from('split_expenses')
      .select(`
        *,
        paid_member:group_members!paid_by ( name )
      `)
      .eq('group_id', groupId)
      .order('created_at', { ascending: false });
  
    if (error) throw error;
    
    return data.map((e: any) => ({
        ...e,
        payer_name: e.paid_member?.name
    })) as Expense[];
  };
  
  // 5. ADD EXPENSE (The Math Logic)
  export const addExpense = async (
      groupId: string, 
      title: string, 
      amount: number, 
      paidByMemberId: string
  ) => {
      // 1. Get all members to calculate split
      const { data: members, error: e1 } = await supabase
          .from('group_members')
          .select('id')
          .eq('group_id', groupId);
      
      if(e1 || !members) throw e1;
  
      // 2. Insert the Main Expense Record
      const { data: expense, error: e2 } = await supabase
          .from('split_expenses')
          .insert({
              group_id: groupId,
              paid_by: paidByMemberId,
              title,
              amount,
              split_type: 'equal'
          })
          .select()
          .single();
      
      if(e2) throw e2;
  
      // 3. Calculate Shares (Equal Split)
      // Formula: Total / Count. Everyone owes this amount EXCEPT the payer.
      const splitAmount = amount / members.length;
      const shareRecords = [];
  
      for(const member of members) {
          if(member.id !== paidByMemberId) {
              shareRecords.push({
                  expense_id: expense.id,
                  member_id: member.id,
                  owed_amount: splitAmount,
                  is_paid: false
              });
          }
      }
  
      // 4. Insert Debt Records
      if(shareRecords.length > 0) {
          const { error: e3 } = await supabase.from('expense_shares').insert(shareRecords);
          if(e3) throw e3;
      }
  };

  // 6. GET SINGLE GROUP (For Details Page)
export const getGroupById = async (id: string) => {
    const { data, error } = await supabase
      .from('groups')
      .select(`*, group_members(*)`)
      .eq('id', id)
      .single();
    if (error) throw error;
    return data as Group;
  };
  
  // 7. DELETE GROUP
  export const deleteGroup = async (id: string) => {
    const { error } = await supabase.from('groups').delete().eq('id', id);
    if (error) throw error;
  };
  
  // 8. UPDATE GROUP (Name/Icon)
  export const updateGroup = async (id: string, name: string) => {
    const { error } = await supabase.from('groups').update({ name }).eq('id', id);
    if (error) throw error;
  };
  
  // 9. GET SINGLE EXPENSE (For Edit Page)
  export const getExpenseById = async (id: string) => {
    const { data, error } = await supabase
      .from('split_expenses')
      .select(`*, paid_member:group_members!paid_by(name)`)
      .eq('id', id)
      .single();
    if (error) throw error;
    return data;
  };
  
  // 10. DELETE EXPENSE
  export const deleteExpense = async (id: string) => {
    const { error } = await supabase.from('split_expenses').delete().eq('id', id);
    if (error) throw error;
  };
  
// 11. UPDATE EXPENSE (Robust Version)
// This deletes old debts and recalculates new ones if the amount changed.
export const updateExpense = async (id: string, title: string, amount: number) => {
    // 1. Get the current expense details before updating
    const { data: oldExpense, error: fetchError } = await supabase
      .from('split_expenses')
      .select('amount, group_id, paid_by')
      .eq('id', id)
      .single();
  
    if (fetchError) throw fetchError;
  
    // 2. Update the Expense Title & Amount
    const { error: updateError } = await supabase
      .from('split_expenses')
      .update({ title, amount })
      .eq('id', id);
  
    if (updateError) throw updateError;
  
    // 3. IF AMOUNT CHANGED: We must recalculate everyone's share
    if (oldExpense.amount !== amount) {
       console.log("Recalculating shares...");
  
       // A. Delete old shares
       const { error: deleteError } = await supabase
          .from('expense_shares')
          .delete()
          .eq('expense_id', id);
       
       if (deleteError) throw deleteError;
  
       // B. Fetch Group Members to calculate new split
       const { data: members, error: memberError } = await supabase
          .from('group_members')
          .select('id')
          .eq('group_id', oldExpense.group_id);
       
       if (memberError || !members) throw memberError;
  
       // C. Calculate New Shares
       const splitAmount = amount / members.length;
       const newShares = members
          .filter(m => m.id !== oldExpense.paid_by) // Don't charge the payer
          .map(m => ({
              expense_id: id,
              member_id: m.id,
              owed_amount: splitAmount,
              is_paid: false
          }));
  
       // D. Insert New Shares
       if (newShares.length > 0) {
          const { error: insertError } = await supabase
              .from('expense_shares')
              .insert(newShares);
          if (insertError) throw insertError;
       }
    }
  };