# Study email templates

Email templates for the `default` (infectieradar) study, kept here so we have the
source. The build does not use them: upload them in the admin app under
Messaging → study email templates, with the message type, subject and header
overrides below.

Each folder is one message type and holds one HTML file per language. The
templates use Go templating; the backend fills in values such as `loginToken`
and `studyKey`.

## participant-notification

Tells participants that a message from the research team is waiting in the
portal. Sent when infectieradar-tools adds a message for a participant: the tools
fire the custom event `participant-notification-added`, the study rules queue a
`participant-notification` message, and the messaging job sends it on its next run.
Only active participants get the email: the messaging job skips other study statuses.

Go live in this order: upload the template and the new study rules first, then deploy
the tools. Events fired before the rules are live don't queue an email, and they are
not replayed later.

| | |
| --- | --- |
| Message type | `participant-notification` |
| Study | `default` |
| Default language | `nl` |
| Subject (nl) | `Nieuw bericht in uw Infectieradar-portaal` |
| From | `"Infectieradar.nl" <noreply@infectieradar.nl>` |
| Sender | `noreply@infectieradar.nl` |
| Reply-To | `infectieradar@rivm.nl` |
