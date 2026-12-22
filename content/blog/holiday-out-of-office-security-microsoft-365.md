---
title: "Holiday Out-of-Office Security: Shared Mailboxes, MFA, and Delegation"
date: 2026-12-24
updated: 2026-12-22
description: >-
  Who’s watching the inbox while your team is away? Learn how to use Microsoft
  365 shared mailboxes, MFA, and delegation to keep holiday coverage secure.
category: Security
image: /assets/blog/recon-holiday-out-of-office-security.webp
imageAlt: >-
  A teal mailbox filled with envelopes has a brass keyhole on its front. A red
  suitcase sits beside a door decorated with a Christmas wreath.
draft: false
---
# Holiday Out-of-Office Security: Shared Mailboxes, MFA, and Delegation

*Your out-of-office reply can tell a customer you’re away. Who’s going to answer their question? Here’s how to keep business email moving over the holidays without sharing passwords or turning off security protections.*

At 6:15 on Christmas Eve, a customer emails your Beaumont office. A delivery in Port Arthur has moved up two hours, and the driver needs to know which gate to use.

Your dispatcher is on vacation. The employee covering the morning shift opens the dispatch mailbox, finds the message, and types a reply.

Then Outlook tells her she doesn’t have permission to send it.

The team tested whether she could open the inbox before everyone left. Nobody tested whether she could answer a customer.

It’s an easy detail to miss. And when a driver is already on the road, somebody may be tempted to call the dispatcher at home and ask for a password or a sign-in code.

**A better holiday handoff lets the person on duty do the work using their own account.**

At Recon Managed Services, we recommend starting with one question. What will the person covering the job actually need to do?

The answer determines whether you need a simple automatic reply, a shared mailbox, or temporary access to a coworker’s email or calendar.

## 1. Decide Which Messages Need an Answer

Before changing anything in Microsoft 365, sit down with the employee who’s leaving and the person covering for them. Look at a few messages from a typical workday.

Which ones could wait until January? Which ones would leave a customer, a crew, or a supplier waiting on your business?

For a Southeast Texas contractor, a request for a copy of last month’s invoice might wait a few days. A change to tomorrow morning’s jobsite access instructions probably can’t.

Here’s how we’d match the work to the right Outlook feature.

| What needs to happen? | Where to start |

|---|---|

| Let customers know when to expect a reply | Schedule an automatic out-of-office message. |

| Let the dispatch team handle requests across shifts | Use a shared mailbox with assigned coverage. |

| Let a coworker review one project’s correspondence | Share a specific folder if it contains everything they need. |

| Let an assistant handle a manager’s meeting requests | Configure calendar delegation and test meeting invitations. |

| Let a colleague reply for a manager while identifying themselves | Ask IT about Send on Behalf and the access needed to read the relevant messages. |

Start with the smallest amount of access that lets the person complete the job. Someone who only needs to reschedule appointments may have no reason to read confidential employee correspondence.

## 2. Write an Out-of-Office Reply That Gives Customers a Next Step

An effective automatic reply answers two questions. When should the sender expect a response, and where can they get help sooner?

Customers rarely need your travel plans, personal cell number, or a list of everyone else taking vacation. Keep the external message short and direct urgent requests to a business contact someone is actually monitoring.

\[Outlook’s automatic reply settings\]([https://support.microsoft.com/en-us/outlook/mail/how-to-set-up-out-of-office-automatic-replies-in-outlook](https://support.microsoft.com/en-us/outlook/mail/how-to-set-up-out-of-office-automatic-replies-in-outlook)) let Microsoft 365 users schedule start and end times and write separate replies for coworkers and outside senders.

### Out-of-Office Example for Customers and Vendors

&gt; Thank you for your email. I’ll return Monday, January 4, and will respond when I’m back.

&gt;

&gt; For delivery or scheduling changes that need attention sooner, please email [dispatch@example.com](mailto:dispatch@example.com) with your job number and requested change. For same-day assistance, call our main office at \[office phone number\].

&gt;

&gt; Happy holidays!

### Out-of-Office Example for Coworkers

&gt; I’ll be back Monday, January 4. Jordan is covering dispatch during the morning shift, and Taylor takes over at noon. Please send schedule changes to [dispatch@example.com](mailto:dispatch@example.com) so both shifts can see them.

&gt;

&gt; For urgent issues, use the on-call number in the dispatch handoff sheet. The usual payment approval process stays in effect.

Replace the sample names, dates, address, and phone number with your own details. Check the coverage hours before promising a response.

Outlook also offers an option to limit external replies to contacts. That can be useful for an individual mailbox. If new customers regularly write to that address, consider whether they’ll still have a clear way to reach someone.

**An automatic reply leaves the original message in the employee’s inbox.** If a customer needs help today, a reply asking them to email a different address leaves the next step up to them. Decide who will catch urgent requests that customers never resend.

## 3. Use a Shared Mailbox for Work That Belongs to a Team

Think about the addresses your customers use most often. If all scheduling changes go directly to one employee, that person becomes the connection between every customer and every shift.

A Microsoft 365 shared mailbox gives authorized employees a common place to receive and manage messages. Addresses such as `dispatch@example.com`, `billing@example.com`, and `service@example.com` are good examples.

Each employee signs in with their own work account and opens the shared mailbox through Outlook. Microsoft recommends \[keeping direct sign-in blocked for the shared mailbox account\]([https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes?view=o365-worldwide](https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes?view=o365-worldwide)).

That arrangement lets IT grant a new employee access or remove a departing employee without distributing a common password.

### Who Owns the Next Reply?

A shared mailbox still needs someone responsible for checking it. If three employees see a message marked as read, each may assume one of the others handled it.

Give each shift a primary contact and a backup. Agree on how the team will mark an open request, identify who’s handling it, and pass unfinished work to the next shift.

For a small dispatch team, that could be as simple as recording the job number, assigned employee, and next action in the existing dispatch log.

### Make Sure the Next Shift Can See What Was Sent

Microsoft documents an important default behavior. A reply sent from a shared mailbox normally goes into the individual sender’s Sent Items folder. The rest of the team may have no copy in the shared mailbox.

Ask IT to review the \[shared mailbox Sent Items settings\]([https://learn.microsoft.com/en-us/microsoft-365/admin/email/configure-a-shared-mailbox?view=o365-worldwide](https://learn.microsoft.com/en-us/microsoft-365/admin/email/configure-a-shared-mailbox?view=o365-worldwide)) and enable shared copies for the sending permissions your team uses.

When a customer calls at noon, the second shift should be able to see exactly which gate the morning dispatcher told the driver to use.

## 4. Understand Full Access, Send As, and Send on Behalf

“I need access to the mailbox” sounds like a straightforward request. In Microsoft 365, reading a message and sending a reply are separate permissions.

| Permission | What it allows | What the customer sees |

|---|---|---|

| **Full Access** | Open the mailbox and read, add, change, or remove items. Sending requires a separate permission. | This permission alone doesn’t let the employee send from the mailbox. |

| **Send As** | Send a message using the mailbox’s identity. It doesn’t grant permission to read the inbox. | The message appears to come from Dispatch. |

| **Send on Behalf** | Send for another mailbox while identifying the employee. It doesn’t grant permission to read the inbox. | The message identifies Jordan on behalf of Dispatch. |

For the dispatcher in our example, Full Access and Send As may be appropriate if she needs to manage the entire dispatch inbox and reply using the department’s address.

For an assistant covering a manager, Send on Behalf may be a better fit when customers should know who answered. If a coworker only needs to read a handful of messages, \[sharing an Outlook folder\]([https://support.microsoft.com/en-us/outlook/sharing/share-and-access-another-person-s-mailbox-or-folder-in-outlook](https://support.microsoft.com/en-us/outlook/sharing/share-and-access-another-person-s-mailbox-or-folder-in-outlook)) may be sufficient.

One detail worth checking with IT is whether both sending permissions have been assigned. Under \[Exchange Online’s permission rules\]([https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-permissions-for-recipients](https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-permissions-for-recipients)), Send As takes precedence when someone has both. That matters if you expect the recipient to see the employee’s name.

## 5. Keep Multifactor Authentication Turned On

If a coworker calls you on vacation and says, “I just tried to sign in. Can you approve that notification?” the holiday coverage plan needs attention.

Multifactor authentication (MFA) helps protect an employee’s account by requiring an additional way to verify who’s signing in. Approving a coworker’s request lets someone else use that employee’s identity.

With a properly configured shared mailbox, the person on duty signs in with their own Microsoft 365 account and satisfies the security requirements for that account.

Before anyone leaves, make sure the covering employee can use their approved authentication method on the device they’ll actually have available.

- Keep passwords, one-time codes, and authentication approvals private.

- Deny unexpected sign-in requests and report them to IT immediately.

- If you’ve already approved an unfamiliar request, call IT right away from a trusted number.

- If a phone is lost or replaced, follow your organization’s account recovery process.

You shouldn’t have to interrupt Christmas dinner so someone at work can check a delivery schedule.

## 6. Keep Holiday Coverage Inside Approved Business Systems

Forwarding everything to a personal email address might sound convenient when somebody is traveling. It can also send customer records, invoices, attachments, and internal conversations outside the systems your business manages.

Ask IT about approved mobile access, a shared mailbox, or limited delegation instead. Review any existing forwarding rules before the break. If you find \[an unfamiliar destination or a rule that hides incoming messages\]([https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account](https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account)), ask IT to investigate it promptly.

### Keep Payment Approvals Separate From Mailbox Access

An employee covering the billing inbox may need to confirm receipt of an invoice. That doesn’t give them authority to change a supplier’s banking information.

If a vendor requests a payment change, have the employee call a trusted number already on file. Follow your normal approval process, including any second approval your business requires. The \[FBI’s guidance on business email compromise\]([https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise](https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise)) explains why even a familiar email conversation can contain a fraudulent request.

Name an alternate approver before the holidays. If nobody can verify the change, hold it until someone can.

## 7. Test the Handoff From the Customer’s Side

Before the last person leaves, run one complete test using a harmless message and an approved external test address.

1\. **Send a sample request.** Use a subject such as “Test delivery change” and leave out real customer details.

2\. **Read the automatic reply.** Check the return date, contact details, and instructions a customer would receive.

3\. **Follow those instructions.** Confirm that the message reaches the address or person listed in the reply.

4\. **Have the covering employee answer.** They should sign in with their own account on the device they’ll use during the break.

5\. **Check the sender’s name.** Confirm that the customer sees the expected department or delegate.

6\. **Switch shifts.** Ask another authorized employee to find the response and explain what still needs attention.

That last step catches a problem an ordinary sign-in test misses. The first employee may be able to answer a customer perfectly while the next person has no idea what was promised.

## Holiday Email Security Checklist

Use this checklist with your office manager, department leads, and IT provider before the break and again when employees return.

| Task | Complete |

|---|:---:|

| Assign a primary and backup contact for each critical inbox. | ☐ |

| Confirm holiday coverage hours and the urgent contact number. | ☐ |

| Schedule internal and external automatic replies. | ☐ |

| Verify that the alternate address is monitored. | ☐ |

| Decide how to catch urgent messages that customers don’t resend. | ☐ |

| Give each employee only the mailbox or calendar permissions needed. | ☐ |

| Confirm direct sign-in is blocked for shared mailbox accounts. | ☐ |

| Test each covering employee’s own sign-in and MFA. | ☐ |

| Check the From address and shared Sent Items history. | ☐ |

| Review forwarding rules and remove unauthorized destinations with IT. | ☐ |

| Name an alternate payment approver. | ☐ |

| Run a test request through both shifts. | ☐ |

| Record who will remove temporary permissions and when. | ☐ |

| After the break, confirm replies have stopped and temporary access is gone. | ☐ |

## What to Do When Everyone Returns

Scheduled automatic replies can turn themselves off. **The end of an automatic reply doesn’t revoke mailbox permissions.**

On the first day back, have the returning employee and the person who covered for them review open customer requests together. Ask IT to remove temporary folder access, delegation, forwarding, and sending permissions that are no longer needed. Keep the regular team’s standing access in place.

If the same coverage arrangement comes up every holiday, consider making a departmental address the permanent contact for that work. Put it on the forms, quotes, and order confirmations customers actually use.

## How Recon Managed Services Helps Southeast Texas Businesses

For a contractor with a Beaumont office and crews working in Port Arthur and Orange, the person answering dispatch email may change several times before the office reopens. Customers still need one reliable way to reach the team.

At Recon Managed Services, we help businesses manage Microsoft 365, secure employee accounts, and plan for the way people work across locations and shifts.

Through our \[Managed IT Services\]([https://reconms.com/managed/](https://reconms.com/managed/)) and \[Cybersecurity Services\]([https://reconms.com/cybersecurity/](https://reconms.com/cybersecurity/)), we can help your team review mailbox permissions, identify unnecessary access, and work through practical questions about authentication and email security.

Our \[free business security checkup\]([https://reconms.com/free-security-checkup/](https://reconms.com/free-security-checkup/)) is a starting point for reviewing public information about your email domain and website. To see who can open your billing inbox or send messages on behalf of a manager, we’ll need to review those internal settings with your team.

## Frequently Asked Questions About Out-of-Office Security

### Can two employees use a shared mailbox without sharing a password?

Yes. Each person uses their own licensed Exchange Online mailbox and receives the permissions needed to access the shared mailbox. Keep direct sign-in blocked for the shared mailbox account.

### Does a Microsoft 365 shared mailbox need its own MFA phone?

No. In the standard shared mailbox setup, each authorized employee signs in through their own account. Enforce MFA for those individual accounts and keep the shared mailbox’s direct sign-in blocked.

### Can I let someone manage my calendar without opening my entire inbox?

Yes. Outlook supports calendar delegation. Ask IT to configure the level of access needed and test who receives meeting requests, updates, and cancellations before you leave.

### Will my out-of-office reply automatically forward email to a coworker?

No. An automatic reply sends a response to the sender. Forwarding, shared mailbox access, and delegation are separate settings.

### Why can I open a shared mailbox but can’t send a reply from it?

Full Access lets you manage mailbox contents. Ask your IT provider to verify the From address and whether you have the appropriate Send As or Send on Behalf permission.

### Should I put my vacation dates in an external reply?

A return date or expected response time can be helpful. Leave out your itinerary, personal phone number, staffing details, and internal approval procedures. Give customers a business contact they can use while you’re away.

## Give Your Team a Real Holiday Break

Think back to that driver waiting for directions on Christmas Eve.

A successful handoff means the morning dispatcher can answer from the right address, the next shift can see what she sent, and the employee on vacation can leave their phone alone.

If you’re unsure who can read, send, or forward email on behalf of your business, start with the inbox that would cause the most trouble if nobody could answer it tomorrow.

**\[Contact Recon Managed Services\]([https://reconms.com/contact/)](https://reconms.com/contact/)**)** to talk through your Microsoft 365 email coverage and security settings.

**Recon Managed Services**  

2590 Calder Avenue  

Beaumont, TX 77702  

**Phone:** (409) 757-8115  

**Website:** \[[www.reconms.com](http://www.reconms.com)\]([https://reconms.com](https://reconms.com))

*IT that works. So you can.*