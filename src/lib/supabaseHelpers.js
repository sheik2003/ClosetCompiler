import { supabase } from './supabaseClient';

// =====================================================
// ITEMS (Clothing) Operations
// =====================================================

export const getItems = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

export const getItemsByCategory = async (category) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .eq('user_id', user.id)
    .eq('category', category)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

export const createItem = async (item) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data, error } = await supabase
    .from('items')
    .insert([{
      ...item,
      user_id: user.id
    }])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const updateItem = async (id, updates) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { data, error } = await supabase
    .from('items')
    .update(updates)
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const deleteItem = async (id) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { error } = await supabase
    .from('items')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);
  
  if (error) throw error;
};

// =====================================================
// LOOKS (Outfits) Operations
// =====================================================

export const getLooks = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { data, error } = await supabase
    .from('looks')
    .select(`
      *,
      look_items (
        item_id,
        position,
        items (*)
      )
    `)
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

export const createLook = async (lookData, itemIds) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  // Create the look
  const { data: look, error: lookError } = await supabase
    .from('looks')
    .insert([{
      name: lookData.name,
      image_url: lookData.image_url,
      user_id: user.id
    }])
    .select()
    .single();
  
  if (lookError) {
    console.error('Error creating look:', lookError);
    throw lookError;
  }
  
  // Create look_items entries
  // We need to ensure items exist in the items table (look_items references items, not public_items)
  if (itemIds && itemIds.length > 0) {
    try {
      // First, check if items exist in items table
      const { data: existingItems } = await supabase
        .from('items')
        .select('id')
        .in('id', itemIds)
        .eq('user_id', user.id);
      
      const existingIds = existingItems?.map(item => item.id) || [];
      const missingIds = itemIds.filter(id => !existingIds.includes(id));
      
      // If items are missing, they might be from public_items
      // Try to get them from public_items and create in items table
      if (missingIds.length > 0) {
        const { data: publicItems } = await supabase
          .from('public_items')
          .select('*')
          .in('id', missingIds);
        
        if (publicItems && publicItems.length > 0) {
          // Create items in items table from public_items
          const itemsToCreate = publicItems.map(publicItem => ({
            user_id: user.id,
            name: publicItem.name,
            category: publicItem.category,
            color: publicItem.color,
            price: publicItem.price,
            image_url: publicItem.image_url
          }));
          
          const { data: newItems, error: createError } = await supabase
            .from('items')
            .insert(itemsToCreate)
            .select('id');
          
          if (createError) {
            console.error('Error creating items from public_items:', createError);
            throw new Error('Failed to sync items. Please try again.');
          }
          
          // Map public_item IDs to new item IDs
          const idMap = {};
          publicItems.forEach((publicItem, index) => {
            idMap[publicItem.id] = newItems[index].id;
          });
          
          // Replace missing IDs with new item IDs
          itemIds = itemIds.map(id => idMap[id] || id);
        }
      }
      
      const lookItems = itemIds.map((itemId, index) => ({
        look_id: look.id,
        item_id: itemId,
        position: index
      }));
      
      const { error: itemsError } = await supabase
        .from('look_items')
        .insert(lookItems);
      
      if (itemsError) {
        console.error('Error creating look_items:', itemsError);
        // If look_items creation fails, delete the look to maintain consistency
        await supabase.from('looks').delete().eq('id', look.id);
        throw itemsError;
      }
    } catch (err) {
      // If look_items creation fails, delete the look to maintain consistency
      await supabase.from('looks').delete().eq('id', look.id);
      throw err;
    }
  }
  
  return look;
};

export const updateLook = async (id, lookData, itemIds) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  // Update the look
  const { data: look, error: lookError } = await supabase
    .from('looks')
    .update({
      name: lookData.name,
      image_url: lookData.image_url,
      updated_at: new Date().toISOString()
    })
    .eq('id', id)
    .eq('user_id', user.id)
    .select()
    .single();
  
  if (lookError) throw lookError;
  
  // Delete existing look_items
  const { error: deleteError } = await supabase
    .from('look_items')
    .delete()
    .eq('look_id', id);
  
  if (deleteError) throw deleteError;
  
  // Create new look_items entries
  // Ensure items exist in items table (same logic as createLook)
  if (itemIds && itemIds.length > 0) {
    try {
      // Check if items exist in items table
      const { data: existingItems } = await supabase
        .from('items')
        .select('id')
        .in('id', itemIds)
        .eq('user_id', user.id);
      
      const existingIds = existingItems?.map(item => item.id) || [];
      const missingIds = itemIds.filter(id => !existingIds.includes(id));
      
      // If items are missing, get them from public_items and create in items table
      if (missingIds.length > 0) {
        const { data: publicItems } = await supabase
          .from('public_items')
          .select('*')
          .in('id', missingIds);
        
        if (publicItems && publicItems.length > 0) {
          const itemsToCreate = publicItems.map(publicItem => ({
            user_id: user.id,
            name: publicItem.name,
            category: publicItem.category,
            color: publicItem.color,
            price: publicItem.price,
            image_url: publicItem.image_url
          }));
          
          const { data: newItems, error: createError } = await supabase
            .from('items')
            .insert(itemsToCreate)
            .select('id');
          
          if (createError) {
            console.error('Error creating items from public_items:', createError);
            throw new Error('Failed to sync items. Please try again.');
          }
          
          // Map public_item IDs to new item IDs
          const idMap = {};
          publicItems.forEach((publicItem, index) => {
            idMap[publicItem.id] = newItems[index].id;
          });
          
          // Replace missing IDs with new item IDs
          itemIds = itemIds.map(id => idMap[id] || id);
        }
      }
      
      const lookItems = itemIds.map((itemId, index) => ({
        look_id: look.id,
        item_id: itemId,
        position: index
      }));
      
      const { error: itemsError } = await supabase
        .from('look_items')
        .insert(lookItems);
      
      if (itemsError) throw itemsError;
    } catch (err) {
      console.error('Error updating look_items:', err);
      throw err;
    }
  }
  
  return look;
};

export const deleteLook = async (id) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { error } = await supabase
    .from('looks')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id);
  
  if (error) throw error;
};

// =====================================================
// CALENDAR Operations
// =====================================================

export const getCalendarEntries = async (startDate, endDate) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { data, error } = await supabase
    .from('calendar_entries')
    .select(`
      *,
      looks (*)
    `)
    .eq('user_id', user.id)
    .gte('date', startDate)
    .lte('date', endDate)
    .order('date', { ascending: true });
  
  if (error) throw error;
  return data || [];
};

export const createCalendarEntry = async (date, lookId, notes = null) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data, error } = await supabase
    .from('calendar_entries')
    .upsert({
      user_id: user.id,
      date,
      look_id: lookId,
      notes
    }, {
      onConflict: 'user_id,date'
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// =====================================================
// PACKING LISTS Operations
// =====================================================

export const getPackingLists = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { data, error } = await supabase
    .from('packing_lists')
    .select(`
      *,
      packing_list_items (
        item_id,
        quantity,
        items (*)
      )
    `)
    .eq('user_id', user.id)
    .order('trip_date', { ascending: true });
  
  if (error) throw error;
  return data || [];
};

export const createPackingList = async (listData) => {
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data, error } = await supabase
    .from('packing_lists')
    .insert([{
      ...listData,
      user_id: user.id
    }])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const addItemToPackingList = async (listId, itemId, quantity = 1) => {
  const { data, error } = await supabase
    .from('packing_list_items')
    .insert([{
      list_id: listId,
      item_id: itemId,
      quantity
    }])
    .select();
  
  if (error) throw error;
  return data;
};

// =====================================================
// IMAGE UPLOAD
// =====================================================

export const uploadImage = async (file, folder = 'items') => {
  const { data: { user } } = await supabase.auth.getUser();
  const fileExt = file.name.split('.').pop();
  const fileName = `${user.id}/${folder}/${Date.now()}.${fileExt}`;
  
  const { data, error } = await supabase.storage
    .from('images')
    .upload(fileName, file);
  
  if (error) throw error;
  
  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('images')
    .getPublicUrl(fileName);
  
  return publicUrl;
};

export const uploadImageToUniversalCloset = async (file, category = 'items') => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const fileExt = file.name.split('.').pop();
  const fileName = `items/${category}/${Date.now()}_${file.name}`;
  
  const { data, error } = await supabase.storage
    .from('universal_closet')
    .upload(fileName, file);
  
  if (error) throw error;
  
  // Get public URL
  const { data: { publicUrl } } = supabase.storage
    .from('universal_closet')
    .getPublicUrl(fileName);
  
  return publicUrl;
};

export const deleteImage = async (filePath) => {
  const { error } = await supabase.storage
    .from('images')
    .remove([filePath]);
  
  if (error) throw error;
};

// =====================================================
// AUTH Operations
// =====================================================

export const signInWithEmail = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  
  if (error) throw error;
  return data;
};

export const signUpWithEmail = async (email, password, displayName) => {
  console.log('Attempting signup with:', { email, displayName });
  
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: displayName
      },
      emailRedirectTo: window.location.origin
    }
  });
  
  console.log('Signup response:', { data, error });
  
  if (error) {
    console.error('Signup error details:', {
      message: error.message,
      status: error.status,
      name: error.name,
      fullError: error
    });
    throw error;
  }
  
  // Note: If email confirmation is enabled, user will be created but not logged in
  if (data.user && !data.session) {
    console.warn('User created but no session - email confirmation may be required');
  }
  
  // Create profile (don't fail signup if profile creation fails)
  // The trigger will automatically seed default items when profile is created
  if (data.user) {
    try {
      const { error: profileError } = await supabase
        .from('profiles')
        .insert([{
          id: data.user.id,
          display_name: displayName
        }]);
      
      if (profileError) {
        console.warn('Profile creation failed (user still created):', profileError);
        // Don't throw - user account was created successfully
      } else {
        console.log('Profile created - default items will be seeded automatically');
      }
    } catch (profileErr) {
      console.warn('Profile creation error (user still created):', profileErr);
      // Don't throw - user account was created successfully
    }
  }
  
  return data;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};

// =====================================================
// UNIVERSAL CLOSET Operations
// =====================================================

// Get all public items (Universal Closet)
export const getPublicItems = async () => {
  const { data, error } = await supabase
    .from('public_items')
    .select('*')
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data || [];
};

// Get user's personal closet items
export const getMyCloset = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { data, error } = await supabase
    .from('user_closet')
    .select(`
      id,
      item_id,
      added_at,
      item:public_items(*)
    `)
    .eq('user_id', user.id)
    .order('added_at', { ascending: false });
  
  if (error) {
    // Provide a more helpful error message
    if (error.message?.includes('relation') || error.message?.includes('does not exist')) {
      throw new Error('Database tables not found. Please run universal-closet-schema.sql in Supabase SQL Editor.');
    }
    throw error;
  }
  return data || [];
};

// Upload item to Universal Closet and add to user's closet
export const uploadItemToUniversalCloset = async (file, itemData) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  try {
    // Upload image to storage
    const imageUrl = await uploadImageToUniversalCloset(file, itemData.category || 'items');
    
    // Create public item
    const { data: publicItem, error: publicError } = await supabase
      .from('public_items')
      .insert([{
        uploader_id: user.id,
        name: itemData.name,
        category: itemData.category,
        color: itemData.color || null,
        tags: itemData.tags || [],
        price: itemData.price ? parseFloat(itemData.price) : null,
        image_url: imageUrl
      }])
      .select()
      .single();
    
    if (publicError) {
      console.error('Error creating public item:', publicError);
      throw new Error(publicError.message || 'Failed to create item');
    }
    
    // Add to user's closet
    const { error: closetError } = await supabase
      .from('user_closet')
      .insert([{
        user_id: user.id,
        item_id: publicItem.id
      }]);
    
    if (closetError) {
      console.error('Error adding to user closet:', closetError);
      // Don't throw - item was created successfully, just failed to add to closet
      // User can add it manually later
      console.warn('Item created but failed to add to closet:', closetError.message);
    }
    
    return publicItem;
  } catch (err) {
    console.error('Error in uploadItemToUniversalCloset:', err);
    throw err;
  }
};

// Add item from Universal Closet to user's closet
export const addItemToMyCloset = async (itemId) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  // Check if already in closet
  const { data: existing } = await supabase
    .from('user_closet')
    .select('id')
    .eq('user_id', user.id)
    .eq('item_id', itemId)
    .single();
  
  if (existing) {
    return { alreadyAdded: true };
  }
  
  const { data, error } = await supabase
    .from('user_closet')
    .insert([{
      user_id: user.id,
      item_id: itemId
    }])
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// Remove item from user's closet
export const removeItemFromMyCloset = async (itemId) => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');
  
  const { error } = await supabase
    .from('user_closet')
    .delete()
    .eq('user_id', user.id)
    .eq('item_id', itemId);
  
  if (error) throw error;
};

