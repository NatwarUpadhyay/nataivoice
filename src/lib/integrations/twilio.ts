export type TwilioCallRequest = {
  to: string;
  from: string;
  twimlUrl?: string;
  recordingEnabled?: boolean;
  metadata?: Record<string, string>;
};

export type TwilioSmsRequest = {
  to: string;
  from: string;
  body: string;
  metadata?: Record<string, string>;
};

export function isTwilioConfigured() {
  return Boolean(
    process.env.TWILIO_ACCOUNT_SID &&
      process.env.TWILIO_AUTH_TOKEN &&
      process.env.TWILIO_PHONE_NUMBER
  );
}

export function getTwilioEnvSummary() {
  return {
    accountSidSet: Boolean(process.env.TWILIO_ACCOUNT_SID),
    authTokenSet: Boolean(process.env.TWILIO_AUTH_TOKEN),
    phoneNumberSet: Boolean(process.env.TWILIO_PHONE_NUMBER),
  };
}

export async function sendTwilioCall(_request: TwilioCallRequest) {
  throw new Error(
    "Twilio integration skeleton only. Wire the Twilio SDK, auth, and call orchestration here."
  );
}

export async function sendTwilioSms(_request: TwilioSmsRequest) {
  throw new Error(
    "Twilio integration skeleton only. Wire the Twilio SDK, auth, and SMS delivery here."
  );
}