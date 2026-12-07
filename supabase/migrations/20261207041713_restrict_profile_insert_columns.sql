-- Security fix: column restrictions applied to UPDATE only, so a member could
-- INSERT a Profile with is_verified = true (free badge) or a custom_domain
-- belonging to someone else (domain squatting). Mirror the update grant list
-- for INSERT (plus account_id, which the insert policy pins to the caller).
revoke insert on profiles from authenticated;
grant insert (account_id, username, display_name, bio, avatar_url, timezone,
              theme_id, theme_settings, seo_metadata, integrations, redirect_config)
  on profiles to authenticated;
