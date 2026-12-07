-- Security fix: the update policy's WITH CHECK didn't re-verify ownership of
-- the *new* row, so an owner of Profile A could move an editor row to any
-- Profile B (`set profile_id = B`) and grant that editor access to B.
-- Editor rows have nothing to edit, so membership changes are delete + insert.
drop policy "profile_members: owner updates editors" on profile_members;
revoke update on profile_members from authenticated;
