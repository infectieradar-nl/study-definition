import { SurveyDefinition } from "case-editor-tools/surveys/types";
import { SurveyEngine } from "case-editor-tools/surveys";
import { FinalText, HasSymptomsGroup, QWithin24hours, SelfSwabTemporaryInfo, SymptomsGroup } from "../questionPools/weeklyQuestions";
import { surveyKeys } from "../constants";
import { ParticipantFlags } from "../participantFlags";

class WeeklyDef extends SurveyDefinition {
  SelfSwabTemporaryInfo: SelfSwabTemporaryInfo;

  QWithin24hours: QWithin24hours;

  // symptoms:
  Q1: SymptomsGroup;
  HS: HasSymptomsGroup;


  FinalText: FinalText;


  constructor() {
    super({
      surveyKey: surveyKeys.weekly,
      name: new Map([
        ["en", "How do you feel today?"],
        ["nl", "Wekelijkse vragenlijst"],
      ]),
      description: new Map([
        ["en", "Survey about your health status in the last week."],
        ["nl", "Klik hier voor uw vragenlijst over u klachten in de afgelopen week. Meld alsjeblieft ook als u geen klachten had."],
      ]),
      durationText: new Map([
        ["en", "15 seconds to 3 minutes, depending on your symptoms."],
        ["nl", "Invullen duurt 15 seconden tot 3 minuten, afhankelijk van uw klachten."],
      ])
    });

    this.SelfSwabTemporaryInfo = new SelfSwabTemporaryInfo(this.key, SurveyEngine.participantFlags.hasKeyAndValue(
      ParticipantFlags.selfSwabbing.key, ParticipantFlags.selfSwabbing.values.active
    ));

    const isRequired = true;

    // Initialize/Configure questions here:
    const isWithin24hours = SurveyEngine.compare.lte(
      SurveyEngine.timestampWithOffset({ days: -1 }),
      SurveyEngine.participantFlags.getAsNum(ParticipantFlags.lastWeeklySubmission.key),
    )
    this.QWithin24hours = new QWithin24hours(this.key, isWithin24hours, isRequired);

    this.Q1 = new SymptomsGroup(this.key, SurveyEngine.logic.or(
      SurveyEngine.singleChoice.any(this.QWithin24hours.key, '2'),
      SurveyEngine.logic.not(isWithin24hours)
    ));

    const hasAnySymptoms = SurveyEngine.multipleChoice.none(this.Q1.QSymptoms.key, this.Q1.QSymptoms.optionKeys.no);
    const hasFeverCondition = SurveyEngine.multipleChoice.any(this.Q1.QSymptoms.key, this.Q1.QSymptoms.optionKeys.fever);
    this.HS = new HasSymptomsGroup(this.key, hasAnySymptoms, hasFeverCondition);

    this.FinalText = new FinalText(this.key);
  }

  buildSurvey() {
    // Define order of the questions here:
    this.addItem(this.SelfSwabTemporaryInfo.get());
    this.addItem(this.QWithin24hours.get());

    this.addItem(this.Q1.get());
    this.addItem(this.HS.get());

    this.addItem(this.FinalText.get());
  }
}

export const Weekly = new WeeklyDef();
