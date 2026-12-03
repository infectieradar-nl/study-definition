
export const surveyKeys = {
  weekly: 'weekly',
  intake: 'intake',
  SwabEntry: 'SwabEntry',
  SwabStudyFull: 'SwabStudyFull',
  SwabSample: 'SwabSample',
  SwabNotSelected: 'SwabNotSelected',
  QuitSwabbing: 'QuitSwabbing',
  vaccinQuestions: 'vaccinQuestions',
  interval: 'interval',
}

export const externalServiceNames = {
  entryCodeUsed: 'entryCodeUsed',
  samplerInviteResponse: 'samplerInviteResponse',
  samplerIsSelected: 'samplerIsSelected',
  samplerIsStudyFull: 'samplerIsStudyFull',
}

export const reports = {
  selfSwabbingEntry: {
    key: 'selfSwabbingEntry'
  },
  selfSwabbingQuit: {
    key: 'selfSwabbingQuit'
  },
  orderTestKit: {
    key: 'orderTestKit',
    dataKeys: {
      kitType: 'kitType'
    }
  }
}

export const messageTypes = {
  reinviteToIntake: 'reinviteToIntake',
  selftestConfirmation: 'selftest-confirmation',
  invitationSelfswabExistingusers: 'invitation-selfswab-existingusers',
  infosAfterSelectionForSwabbing: 'infos-after-selection-for-swabbing',
  onOrderTestKitReceivedNkMonster: 'onOrderTestKitReceived-nk_monster',
  onOrderTestKitReceivedCorona: 'onOrderTestKitReceived-corona',
  // Email telling the participant that a new message is waiting in the portal.
  // Template: emailTemplates/participant-notification/
  participantNotification: 'participant-notification',
}

export const linkingCodeKeys = {
  selfSwabbing: 'labResultLinkingCode'
}

export const studyCodeLists = {
  selfSwabbingLinkingCodes: 'selfSwabbingLinkingCodes'
}

export enum CustomEventKeys {
  orderTestKit = 'order-test-kit',
  participantIdentifierLinked = 'participant-identifier-linked',
  // Sent by infectieradar-tools after it adds a participantNotification report.
  participantNotificationAdded = 'participant-notification-added',
}

export const studyVariables = {
  pienterSampleMaxParticipants: 'pienterSampleMaxParticipants',
}

export const studyCounters = {
  pienterSample: 'pienter_sample',
}
