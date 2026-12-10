#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================
backend:
  - task: "POST /api/contact (Resend email, validation, honeypot, rate limit)"
    implemented: true
    working: true
    file: "app/api/contact/route.ts"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
        -working: true
        -agent: "testing"
        -comment: "Tested via public URL. Valid request -> 201 {ok:true} (Resend call succeeded, no errors in logs). Missing name/invalid email/short message/name>100/phone>40/non-JSON -> 400. Honeypot website='spam' -> 201 in ~4ms (no email attempted; valid sends ~78ms). Unknown division 'bogus' -> 201 (falls back to group). Rate limit: 5 valid sends (counted only after validation) then 6th+ -> 429. Note: rate limit is in-memory per instance; invalid/honeypot requests do not count. ~5 real test emails were sent to the owner (sam@ghrgrp.com or CONTACT_RECIPIENT)."

agent_communication:
    -agent: "testing"
    -message: "Contact API all checks passed; no code modified. Note ~5 test emails delivered to owner during testing."

user_problem_statement: "Add a contact form to all four contact pages (/contact, /construction/contact, /management/contact, /equities/contact) that emails sam@ghrgrp.com via Resend (test sender onboarding@resend.dev, key RESEND_API_KEY in env)."
backend:
  - task: "POST /api/contact sends email via Resend"
    implemented: true
    working: "NA"
    file: "app/api/contact/route.ts"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
        -working: "NA"
        -agent: "main"
        -comment: "Validates name/email/message, honeypot field 'website', rate limit 5/10min per IP, division one of group|construction|management|equities. Sends to sam@ghrgrp.com with replyTo=visitor. Returns 201 {ok:true}; 400 on invalid; 429 rate limit; 502 on Resend error."
test_plan:
  current_focus:
    - "POST /api/contact sends email via Resend"
  test_all: false
  test_priority: "high_first"
agent_communication:
    -agent: "main"
    -message: "Please test POST {NEXT_PUBLIC_BASE_URL}/api/contact. Do ONE real valid send (it emails the owner), then test validation 400s (missing name, bad email, short message), honeypot (returns 201 but sends nothing), and long fields. Avoid >5 requests/IP/10min for the valid path (rate limit 429 is expected behavior)."

agent_communication:
    -agent: "testing"
    -message: "Single POST /api/contact (group, Sender Test) -> 201 {ok:true}, no Resend errors in nextjs logs. HOWEVER source /app/app/api/contact/route.ts line 73 still has fallback 'GHR Website <onboarding@resend.dev>' (reads process.env.RESEND_FROM; RESEND_FROM not set in /app/.env or the running process env; compiled .next bundle also has onboarding@resend.dev). So the ghrgrp.com sender is NOT in use; the 201 was via onboarding@resend.dev."

agent_communication:
    -agent: "main"
    -message: "Sender default changed to 'GHR Website <contact@ghrgrp.com>' (domain ghrgrp.com now verified in Resend). Please do ONE real valid POST /api/contact (division 'group') and confirm 201; if 502, report exact Resend error from nextjs logs (e.g. domain not verified / key restricted). Rate limit 5/IP/10min."

agent_communication:
    -agent: "testing"
    -message: "Verified route.ts line 73 = 'GHR Website <contact@ghrgrp.com>'. ONE POST /api/contact (group, Sender Test 2) -> HTTP 502 (Cloudflare edge page wrapping app's 502). nextjs.out.log at same time (15:19:13 UTC): Resend send failed: { message: 'The ghrgrp.com domain is not verified. Please, add and verify your domain on https://resend.com/domains', name: 'validation_error', statusCode: 403 }. So the domain is NOT verified for the RESEND_API_KEY in use (or verification not complete / key belongs to a different Resend account/team). No code modified. Only 1 request sent."

agent_communication:
    -agent: "main"
    -message: "Bug reported on live Vercel site: 'Email service is not configured'. Added GET /api/contact diagnostic ({configured:boolean, environment, resendVariablesSeen:[names only]}) and getApiKey() that trims/unquotes RESEND_API_KEY and accepts aliases RESEND_KEY/RESEND_API_TOKEN/RESEND_TOKEN. Please verify GET returns configured:true locally and never exposes the key value; verify POST valid still returns 201 (ONE real send max), and invalid -> 400."

agent_communication:
    -agent: "testing"
    -message: "Config-change retest (no code modified): GET /api/contact -> 200 {configured:true, environment:'development', resendVariablesSeen:['RESEND_API_KEY','npm_package_dependencies_resend']}; key value NOT present in body (compared against the running process env value; names only). POST valid (management) -> 201 {ok:true} (1 real email). 'short' message -> 400. Non-JSON body -> 400. nextjs log: no errors, except expected warning 'Sender domain not verified for this Resend key; using fallback sender' (ghrgrp.com still unverified in this Resend account; fallback onboarding@resend.dev delivered OK). Note: onboarding@resend.dev can only deliver to the Resend account owner's email unless domain verified."
