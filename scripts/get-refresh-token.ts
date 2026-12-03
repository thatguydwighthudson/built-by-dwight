/**
 * One-time script to obtain a Google OAuth refresh token.
 *
 * Usage:
 *   1. Fill GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET below (from Google Cloud Console).
 *   2. Run: npx tsx scripts/get-refresh-token.ts
 *   3. Open the printed URL, sign in, approve Calendar access.
 *   4. Paste the authorization code when prompted.
 *   5. Copy REFRESH TOKEN into .env.local as GOOGLE_REFRESH_TOKEN.
 */

import { google } from 'googleapis'
import * as readline from 'readline'

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || 'YOUR_CLIENT_ID'
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || 'YOUR_CLIENT_SECRET'

const oauth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  'urn:ietf:wg:oauth:2.0:oob',
)

const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  prompt: 'consent',
  scope: ['https://www.googleapis.com/auth/calendar'],
})

console.log('\n1. Open this URL in your browser:\n')
console.log(authUrl)
console.log('\n2. Sign in with the Google account that owns your booking calendar.')
console.log('3. Approve access. Google will show a code (or redirect with ?code=).\n')

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

rl.question('Enter the authorization code: ', async (code) => {
  try {
    const { tokens } = await oauth2Client.getToken(code.trim())
    console.log('\n--- Add these to .env.local ---\n')
    if (tokens.refresh_token) {
      console.log('GOOGLE_REFRESH_TOKEN=' + tokens.refresh_token)
    } else {
      console.log('No refresh_token returned. Revoke app access at https://myaccount.google.com/permissions')
      console.log('and run this script again with prompt=consent (already set).')
    }
    if (tokens.access_token) {
      console.log('\n(Access token expires; you only need the refresh token in .env.local)')
    }
  } catch (err) {
    console.error('Failed to exchange code:', err)
  }
  rl.close()
})
