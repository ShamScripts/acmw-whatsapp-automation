# ACM-W WhatsApp Group Automation - Latest Tracker

This version is mapped to your latest workbook:

`Community_Team_Tracker (1).xlsx`

## It watches this sheet

`Master Task Tracker`

## It uses these columns

A Task ID  
B SEM  
C Event  
D Event Date  
E Category  
F Task  
G Assigned To  
H Assigned Date  
I Due Date  
J Priority  
K Status  
L Waiting On  
M Completed On  
N Days Left  
O Overdue?  
P Remarks  
Q WhatsApp Task  
R Notification Status  

## How it sends

When these fields are filled:

- Event
- Category
- Task
- Assigned To
- Due Date

and column Q is not already `Yes`, it posts to the WhatsApp group and then writes:

- Q = Yes
- R = Sent - timestamp

## Setup

### 1. Install Node.js

Then run inside this folder:

```bash
npm install
```

### 2. Create `.env`

Copy `.env.example` to `.env`.

Set:

```env
PORT=3000
API_SECRET=make-your-own-secret
WHATSAPP_GROUP_NAME=Exact WhatsApp Group Name
```

### 3. Start server

```bash
npm start
```

Scan QR from WhatsApp > Linked devices.

### 4. Use ngrok for testing

```bash
ngrok http 3000
```

Copy the HTTPS URL into `apps-script-latest-tracker.js`:

```js
const SERVER_URL = "https://YOUR-NGROK-URL/send-task";
const API_SECRET = "same-secret-as-env";
```

### 5. Apps Script

Google Sheets > Extensions > Apps Script

Paste `apps-script-latest-tracker.js`.

Then create an installable trigger:

Apps Script > Triggers > Add Trigger

- Function: `handleTaskEdit`
- Event source: `From spreadsheet`
- Event type: `On edit`

Do not rely on the simple `onEdit` trigger because URL fetch needs authorization.

## Note

This uses WhatsApp Web automation through your own logged-in WhatsApp account. It is unofficial. Keep it for internal team use only.
