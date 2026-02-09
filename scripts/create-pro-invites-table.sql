-- Create pro_invites table for managing Pro plan access
CREATE TABLE IF NOT EXISTS pro_invites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  invite_code VARCHAR(10) UNIQUE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'redeemed', 'expired')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  redeemed_at TIMESTAMP WITH TIME ZONE,
  expires_at TIMESTAMP WITH TIME ZONE DEFAULT (NOW() + INTERVAL '30 days'),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Create index on invite_code for faster lookups
CREATE INDEX IF NOT EXISTS idx_pro_invites_code ON pro_invites(invite_code);

-- Create index on user_id
CREATE INDEX IF NOT EXISTS idx_pro_invites_user ON pro_invites(user_id);

-- Create index on status
CREATE INDEX IF NOT EXISTS idx_pro_invites_status ON pro_invites(status);

-- Enable Row Level Security
ALTER TABLE pro_invites ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own invites
CREATE POLICY "Users can view own invites" 
  ON pro_invites 
  FOR SELECT 
  USING (auth.uid() = user_id OR user_id IS NULL);

-- Policy: Anyone can check if an invite code is valid (for redemption)
CREATE POLICY "Anyone can validate invite codes" 
  ON pro_invites 
  FOR SELECT 
  USING (status = 'pending' AND expires_at > NOW());

-- Policy: Only service role can insert/update invites (admin operation)
CREATE POLICY "Service role can manage invites" 
  ON pro_invites 
  FOR ALL 
  USING (auth.jwt() ->> 'role' = 'service_role');

-- Function to generate random invite code
CREATE OR REPLACE FUNCTION generate_invite_code()
RETURNS VARCHAR(10) AS $$
DECLARE
  chars VARCHAR := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; -- Excluded similar looking chars
  result VARCHAR := '';
  i INT;
BEGIN
  FOR i IN 1..10 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::int, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Function to create a new invite
CREATE OR REPLACE FUNCTION create_pro_invite(p_email VARCHAR DEFAULT NULL)
RETURNS TABLE(invite_code VARCHAR, expires_at TIMESTAMP WITH TIME ZONE) AS $$
DECLARE
  v_code VARCHAR;
BEGIN
  -- Generate unique code
  LOOP
    v_code := generate_invite_code();
    EXIT WHEN NOT EXISTS (SELECT 1 FROM pro_invites WHERE pro_invites.invite_code = v_code);
  END LOOP;
  
  -- Insert the invite
  INSERT INTO pro_invites (invite_code, email)
  VALUES (v_code, p_email)
  RETURNING pro_invites.invite_code, pro_invites.expires_at INTO invite_code, expires_at;
  
  RETURN NEXT;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant execute permission on the function
GRANT EXECUTE ON FUNCTION create_pro_invite TO authenticated, anon;
