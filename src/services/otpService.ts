// OTP memory store
let otpStore: Record<string, { code: string; expiry: number; attempts: number }> = {};

// Generate 6 digit OTP
export const generateOTP = () => {
  return Math.floor(
    100000 + Math.random() * 900000
  ).toString();
};

// Save OTP with 5 min expiry
export const saveOTP = (mobile: string, otp: string) => {
  otpStore[mobile] = {
    code: otp,
    expiry: Date.now() + 300000,
    attempts: 0
  };
};

// Verify OTP entered by user
export const verifyOTPCode = (mobile: string, entered: string) => {
  const record = otpStore[mobile];

  if (!record) {
    return {
      ok: false,
      msg: "OTP expired. Request new one."
    };
  }

  if (Date.now() > record.expiry) {
    delete otpStore[mobile];
    return {
      ok: false,
      msg: "OTP expired. Request new one."
    };
  }

  record.attempts++;

  if (record.attempts > 3) {
    delete otpStore[mobile];
    return {
      ok: false,
      msg: "Too many attempts. Request new OTP."
    };
  }

  if (record.code !== entered) {
    const left = 3 - record.attempts;
    return {
      ok: false,
      msg: `Wrong OTP. ${left} attempts left.`
    };
  }

  delete otpStore[mobile];
  return { ok: true, msg: "OTP Verified!" };
};

// Send real OTP via Fast2SMS with CORS Proxy fallbacks
export const sendOTP = async (mobile: string) => {
  const otp = generateOTP()
  saveOTP(mobile, otp)

  const apiKey = "4sCvR87rVDO5fmHqLeux0cNgySnp6WZKGk2iXUAb9FPBYQwIME1N07CvB4EIreiOc2ayUGP3HKdDAMYT"

  // Try Method 1 — Direct GET
  try {
    const direct = await fetch(
      `https://www.fast2sms.com/dev/bulkV2?authorization=${apiKey}&route=otp&variables_values=${otp}&flash=0&numbers=${mobile}`,
      {
        method: "GET",
        headers: {
          "cache-control": "no-cache"
        }
      }
    )
    const d1 = await direct.json()
    if (d1.return === true) {
      return {
        success: true,
        msg: `OTP sent to ••••••${mobile.slice(-4)}`
      }
    }
  } catch (e1) {
    console.log("Direct failed, trying proxy...")
  }

  // Try Method 2 — CORS Proxy
  try {
    const proxy = await fetch(
      `https://corsproxy.io/?https://www.fast2sms.com/dev/bulkV2?authorization=${apiKey}&route=otp&variables_values=${otp}&flash=0&numbers=${mobile}`,
      { method: "GET" }
    )
    const d2 = await proxy.json()
    if (d2.return === true) {
      return {
        success: true,
        msg: `OTP sent to ••••••${mobile.slice(-4)}`
      }
    }
  } catch (e2) {
    console.log("Proxy failed, trying POST...")
  }

  // Try Method 3 — POST with JSON
  try {
    const post = await fetch(
      "https://www.fast2sms.com/dev/bulkV2",
      {
        method: "POST",
        headers: {
          "authorization": apiKey,
          "Content-Type": 
            "application/x-www-form-urlencoded"
        },
        body: `route=otp&variables_values=${otp}&flash=0&numbers=${mobile}`
      }
    )
    const d3 = await post.json()
    if (d3.return === true) {
      return {
        success: true,
        msg: `OTP sent to ••••••${mobile.slice(-4)}`
      }
    }
  } catch (e3) {
    console.log("All methods failed")
  }

  // All failed — show demo OTP on screen
  return {
    success: false,
    msg: "Use OTP shown below",
    demoOTP: otp
  }
}
