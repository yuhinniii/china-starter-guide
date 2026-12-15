export interface TroubleshootItem {
  slug: string;
  cat: 'apps' | 'trains' | 'visa' | 'hotels' | 'payments';
  catLabel: string;
  title: string;
  shortDesc: string;
  updated: string;
  rant: string;
  why: string;
  quickSteps: string[];
  fixes: { heading: string; body: string }[];
  chineseCard?: {
    label: string;
    zh: string;
    en: string;
  };
  relatedGuide: {
    href: string;
    label: string;
  };
  faqs: { q: string; a: string }[];
}

export const TROUBLESHOOT_CATEGORIES = [
  { id: 'all', label: 'All Fixes' },
  { id: 'apps', label: '📱 Apps & eSIM' },
  { id: 'trains', label: '🚄 Trains & Tickets' },
  { id: 'visa', label: '🛂 Visa & Entry' },
  { id: 'hotels', label: '🏨 Hotels' },
  { id: 'payments', label: '💳 Payments' },
] as const;

export const TROUBLESHOOT_ITEMS: TroubleshootItem[] = [
  {
    slug: 'alipay-account-restricted',
    cat: 'payments',
    catLabel: '💳 Payments',
    title: 'Alipay “Account Restricted” Before Your China Trip?',
    shortDesc: 'Why overseas card setup triggers freezes, the VPN trap, Alipay’s English hotline (+86 571 2688 6000), and a Chinese merchant card.',
    updated: 'Dec 2026',
    rant: '“I tried to set up Alipay and link my Visa/Mastercard from home, and it immediately froze with ‘Account Restriction’ or ‘Suspected Malicious Use’.”',
    why: 'Alipay’s automated risk-control system frequently flags overseas registrations when a VPN is active during passport/card setup, when users tap retry repeatedly, or when the home bank blocks the test verification ping.',
    quickSteps: [
      'Turn OFF any VPN while verifying your passport or linking cards in Alipay.',
      'Stop tapping retry — wait 6–12 hours (many overseas flags clear once you land in China on local data).',
      'Notify your home bank beforehand so they don’t block Alipay’s micro-verification ping.',
      'Need manual unlock? Call Alipay’s official English hotline: +86 571 2688 6000 (daily 08:00–24:00 Beijing Time).'
    ],
    fixes: [
      {
        heading: '1. Turn Off Your VPN During Setup',
        body: 'Never run a VPN while registering Alipay, scanning your passport, or adding a bank card. Switch to plain Wi-Fi or mobile data first.'
      },
      {
        heading: '2. Let It Cool Down (or Re-Verify After Landing)',
        body: 'If you hit “Network busy” or a sudden restriction, close the app for 6–12 hours. Many travelers report passport re-verification clears smoothly once they land in China on a local cellular signal.'
      },
      {
        heading: '3. Add Both Visa & Mastercard + Check Name Match',
        body: 'Make sure your card name matches your passport character-for-character and add a backup card. Note that foreign cards cannot pay personal peer-to-peer QR codes (only verified merchant QR codes), and single transactions over ¥200 carry a 3% fee.'
      },
      {
        heading: '4. Call Alipay’s Official English Hotline',
        body: 'Skip the general Chinese hotline (95188). Call +86 571 2688 6000 (0571-26886000 inside mainland China), open Monday–Sunday 08:00–24:00 Beijing Time, or search “Help Center” in-app for English chat.'
      }
    ],
    chineseCard: {
      label: 'SHOW TO MERCHANT IF SCAN FAILS',
      zh: '你好，我的外国银行卡刚才刷不过，请问可以换【微信/支付宝】或者用【现金】付吗？',
      en: 'Hello, my foreign card didn’t go through just now — can I try WeChat/Alipay instead or pay cash?'
    },
    relatedGuide: {
      href: '/en/payment/payment-fails/',
      label: 'Full guide: What to Do When Your Payment Fails in China →'
    },
    faqs: [
      {
        q: 'Why did Alipay restrict my account before flying to China?',
        a: 'Overseas registrations with an active VPN, rapid retry attempts after a failed scan, or home-bank fraud blocks commonly trigger temporary Alipay risk restrictions.'
      },
      {
        q: 'What is Alipay’s official English customer service number?',
        a: 'Alipay’s designated English hotline for international users is +86 571 2688 6000, open daily from 08:00 to 24:00 Beijing Time.'
      }
    ]
  },
  {
    slug: 'esim-no-bank-sms',
    cat: 'apps',
    catLabel: '📱 Apps & eSIM',
    title: 'China eSIM Not Receiving Bank or App SMS Codes?',
    shortDesc: 'Data-only China eSIMs cannot receive 3D-Secure bank codes or WeChat SMS. Exact dual-SIM fix.',
    updated: 'Dec 2026',
    rant: '“My China travel eSIM opens Google and Instagram fine, but I can’t receive SMS verification codes from my bank or Chinese apps.”',
    why: 'Data-only travel eSIMs have no phone number attached, so they cannot receive standard SMS text messages — including bank 3D-Secure codes or app login texts.',
    quickSteps: [
      'Keep your home physical SIM switched ON in your phone strictly for incoming SMS.',
      'Turn Data Roaming OFF on your home SIM so you pay zero roaming data fees.',
      'Set your China travel eSIM as the Mobile Data line (Google/WhatsApp work natively without a VPN).',
      'Finish Alipay, WeChat, and Didi SMS verifications before boarding your flight.'
    ],
    fixes: [
      {
        heading: '1. Configure Dual-SIM Correctly Before Flying',
        body: 'In iPhone/Android cellular settings, label your home SIM as “Primary (Calls/SMS only)” with Data Roaming switched OFF, and set your China eSIM as “Mobile Data”. Receiving incoming SMS abroad is free on almost all global carriers.'
      },
      {
        heading: '2. Switch Bank 2FA From SMS to App Push Notifications',
        body: 'Before departure, enable in-app push approvals or authenticator-app 2FA inside your bank’s mobile app. That way you can approve Alipay/Trip.com charges over eSIM data even if SMS lags.'
      },
      {
        heading: '3. Verify Chinese Apps Before You Land',
        body: 'Complete your initial Alipay, WeChat, and Didi registrations while still at home on your normal phone number so you aren’t troubleshooting SMS codes at airport arrivals.'
      }
    ],
    relatedGuide: {
      href: '/en/life/sim-card-guide/',
      label: 'Full guide: Best China eSIMs & Internet Setup →'
    },
    faqs: [
      {
        q: 'Can a China travel eSIM receive bank SMS verification codes?',
        a: 'No. Most travel eSIMs are data-only and do not include a phone number for standard SMS. Keep your home SIM turned on with Data Roaming disabled to receive incoming SMS.'
      },
      {
        q: 'Do I still need a VPN if I use a foreign travel eSIM in China?',
        a: 'Usually no. Foreign travel eSIMs route traffic outside mainland China, so Google, WhatsApp, Instagram, and Apple Maps work natively without a separate VPN.'
      }
    ]
  },
  {
    slug: '12306-15-day-window-passport-error',
    cat: 'trains',
    catLabel: '🚄 Trains & Tickets',
    title: '12306 Shows “No Trains” or Passport Verification Failed?',
    shortDesc: 'Why bullet trains disappear 3 weeks out, how to bypass 12306 passport errors, and passport gate entry.',
    updated: 'Dec 2026',
    rant: '“I opened the official 12306 railway app a month before my trip and every train shows unavailable — and passport verification keeps rejecting me!”',
    why: 'Chinese railway tickets strictly open 15 days in advance (including the travel day), not 30–60 days. The official 12306 app also rejects foreign names if spacing or order doesn’t match its exact format.',
    quickSteps: [
      'Check the exact 15-day release date — trains simply aren’t on sale 3–4 weeks ahead.',
      'If 12306 passport verification stalls, book on Trip.com (feeds into 12306 and accepts foreign cards smoothly).',
      'Use Trip.com pre-booking to auto-queue tickets the second the 15-day window opens.',
      'Skip paper tickets — scan your physical passport directly at the station turnstile.'
    ],
    fixes: [
      {
        heading: '1. Respect the Strict 15-Day Pre-Sale Window',
        body: 'Seeing zero trains 20–30 days out does not mean they are sold out. Tickets drop 15 days before departure (exact release hour varies by departure station).'
      },
      {
        heading: '2. Bypass 12306 Verification Headaches With Trip.com',
        body: 'Trip.com connects directly to 12306 inventory, supports Visa/Mastercard without Chinese bank hurdles, offers English support, and lets you place a reservation ahead of the 15-day drop.'
      },
      {
        heading: '3. Don’t Panic Over Initial “Sold Out” Screens',
        body: 'Popular routes (Beijing–Shanghai, Chengdu–Xi’an) often sell out fast on release day, but extra carriages and cancellations frequently reopen closer to departure. Waitlisting works.'
      }
    ],
    relatedGuide: {
      href: '/en/transport/high-speed-rail/',
      label: 'Full guide: Booking China High-Speed Rail →'
    },
    faqs: [
      {
        q: 'Why does 12306 show no trains for next month?',
        a: 'China Railway only releases tickets 15 days in advance (inclusive). Search again once your travel date is within 15 days, or pre-queue through Trip.com.'
      },
      {
        q: 'Do foreigners need to print paper train tickets in China?',
        a: 'No. Your electronic ticket is linked directly to your passport. Scan your physical passport at the passport-enabled automatic gate or manned lane.'
      }
    ]
  },
  {
    slug: '240h-transit-airline-pushback',
    cat: 'visa',
    catLabel: '🛂 Visa & Entry',
    title: 'Airline Check-In Refusing 240-Hour Visa-Free Transit?',
    shortDesc: 'How to prove A→China→C eligibility at check-in, port rules, and avoiding denied boarding.',
    updated: 'Dec 2026',
    rant: '“The airline check-in agent wasn’t familiar with China’s 240-hour visa-free transit and almost refused to let me board without a visa.”',
    why: 'Check-in staff at smaller non-Asian departure airports frequently confuse 240-hour Visa-Free Transit (TWOV) with standard tourist visas — or travelers accidentally book A → China → A round trips.',
    quickSteps: [
      'Confirm strict Country A → China → Country/Region C routing (Hong Kong, Macau & Taiwan count as valid C).',
      'Verify BOTH your entry port and exit port are on the official 240-hour approved list.',
      'Print your confirmed onward flight/ferry ticket (with PNR & seat) + the official NIA policy page.',
      'Arrive 30 minutes earlier at check-in so staff have time to verify TIMATIC.'
    ],
    fixes: [
      {
        heading: '1. Double-Check the Golden A → China → C Rule',
        body: 'Your immediate flight into mainland China and your immediate flight out of mainland China must be to two different countries or regions. Example: London → Beijing → Tokyo (valid); London → Beijing → Hong Kong (valid); Tokyo → Beijing → Tokyo (NOT valid).'
      },
      {
        heading: '2. Carry Printed Proof for Desk Agents',
        body: 'Ask the check-in agent to check China’s 240-hour TWOV entry in TIMATIC, and hand them your printed confirmed onward booking showing departure within 240 hours.'
      },
      {
        heading: '3. Pick the Transit Option on the Digital Arrival Card',
        body: 'When filling out China’s online NIA arrival card (or paper card at the airport), select the Temporary Entry / Transit card rather than a standard visa-holder arrival card.'
      }
    ],
    relatedGuide: {
      href: '/en/visa/transit-240/',
      label: 'Full guide: 240-Hour Visa-Free Transit Rules →'
    },
    faqs: [
      {
        q: 'Do Hong Kong, Macau, and Taiwan count as third regions for 240-hour transit?',
        a: 'Yes. Flying e.g. USA → Shanghai → Hong Kong qualifies as a valid A → China → C itinerary under China’s 240-hour visa-free transit rules.'
      }
    ]
  },
  {
    slug: 'hotel-refused-foreign-passport',
    cat: 'hotels',
    catLabel: '🏨 Hotels',
    title: 'China Hotel Refused Foreign Passport at Check-In?',
    shortDesc: 'How to avoid late-night check-in rejections, filter foreign-friendly hotels, and a Chinese desk card.',
    updated: 'Dec 2026',
    rant: '“We arrived at our budget hotel at 11 PM and the front desk said their system couldn’t register foreign passports.”',
    why: 'Although national rules were relaxed, some small independent guesthouses and ultra-budget local chains still lack updated police-registration software or night staff trained to input foreign passport data.',
    quickSteps: [
      'Filter explicitly for “Foreign guests accepted” on Trip.com before booking.',
      'For zero friction, pick international chains (Holiday Inn Express, Hampton, IHG, Marriott) or mid-to-upper local hotels.',
      'Always present your physical passport (photos/scans on your phone are never accepted).',
      'For boutique stays, message the hotel 48 hours ahead to confirm foreign registration.'
    ],
    fixes: [
      {
        heading: '1. Use Trip.com’s Foreign-Guest Filter',
        body: 'Trip.com clearly flags properties experienced with foreign passport registration and provides 24/7 English support to relocate you immediately if a booked hotel ever refuses check-in.'
      },
      {
        heading: '2. Always Carry Your Physical Passport',
        body: 'Hotels in China are legally required to scan and register every foreign guest with local police within 24 hours. A photo of your passport will be turned away.'
      }
    ],
    chineseCard: {
      label: 'SHOW AT HOTEL FRONT DESK',
      zh: '你好，我们持有外国护照，已在预订平台上确认贵酒店可以接待外宾。这是护照原件，麻烦帮我们办理入住登记，谢谢！',
      en: 'Hello, we hold foreign passports and confirmed on the booking platform that foreign guests are accepted. Here are our physical passports for check-in.'
    },
    relatedGuide: {
      href: '/en/life/china-hotels-guide/',
      label: 'Full guide: Booking Foreign-Friendly Hotels in China →'
    },
    faqs: [
      {
        q: 'Can all hotels in China accept foreign passports?',
        a: 'In theory yes, but in practice some small budget guesthouses still lack trained staff or updated registration software. Booking international chains or Trip.com-verified foreign-friendly hotels avoids late-night surprises.'
      }
    ]
  },
  {
    slug: 'didi-driver-calling-chinese-pickup',
    cat: 'trains',
    catLabel: '🚄 Transport & Trains',
    title: 'DiDi Driver Calling in Chinese or Can’t Find Pickup Point?',
    shortDesc: 'How to handle Mandarin driver calls without panicking, use auto-translated in-app photo chat, and avoid cash-payment tricks.',
    updated: 'Dec 2026',
    rant: '“My DiDi driver keeps calling me speaking rapid Mandarin and I have no idea where the car is parked at the train station!”',
    why: 'Airports, railway stations, and busy attractions have designated ride-hailing zones (网约车), and DiDi drivers habitually call to confirm your exact lane or gate number.',
    quickSteps: [
      'Follow station signs for 网约车 (Wǎngyuēchē — Ride-Hailing Pickup Zone) before ordering.',
      'Use DiDi’s in-app text chat instead of phone calls — it auto-translates English to Chinese.',
      'Snap and send a photo of the gate/storefront sign right behind you in the chat; drivers often reply with a photo of their car.',
      'Never pay cash or scan a driver’s personal QR code — all valid DiDi fares charge automatically in-app.'
    ],
    fixes: [
      {
        heading: '1. Switch Immediately to DiDi In-App Chat (Auto-Translated)',
        body: 'You don’t need to panic on a Mandarin voice call. Reply inside the DiDi chat window in plain English — the app translates it into Chinese automatically, and sending a quick photo of your surroundings locates you in seconds.'
      },
      {
        heading: '2. Hand Your Phone to a Hotel Doorman or Security Guard',
        body: 'If you’re standing outside a hotel, mall, or station exit, politely showing your ringing phone to staff or security lets them tell the driver your exact spot in 10 seconds.'
      },
      {
        heading: '3. Verify the Plate & Never Pay Outside the App',
        body: 'Always match the license plate shown in your DiDi app before getting in. If a driver claims in-app payment failed and asks for cash or a personal WeChat transfer, refuse — DiDi charges your linked Alipay/WeChat card automatically.'
      }
    ],
    chineseCard: {
      label: 'PASTE IN DIDI CHAT (OR SHOW BYSTANDER)',
      zh: '师傅你好，我是外国游客听不懂中文，请用滴滴发文字消息（软件会自动翻译），我现在在定位点附近等您！',
      en: 'Hello driver, I am a foreign visitor and don’t understand spoken Chinese. Please message me in DiDi chat (it auto-translates). I am waiting near the pickup pin!'
    },
    relatedGuide: {
      href: '/en/transport/didi/',
      label: 'Full guide: How to Use DiDi in China →'
    },
    faqs: [
      {
        q: 'What should I do when my DiDi driver calls me speaking Chinese?',
        a: 'Hang up politely if you cannot communicate and use DiDi’s built-in text chat, which automatically translates English to Chinese. Sending a photo of your immediate landmark or gate sign is the fastest way to meet up.'
      },
      {
        q: 'Should I ever pay a DiDi driver cash if they say the app failed?',
        a: 'No. DiDi trips booked through Alipay or WeChat mini-programs are charged automatically inside the app. Never pay extra cash or scan a driver’s personal QR code.'
      }
    ]
  },
  {
    slug: 'alipay-metro-qr-code-not-working',
    cat: 'payments',
    catLabel: '💳 Payments',
    title: 'Alipay Metro QR Code Not Scanning at Subway Gate?',
    shortDesc: 'Wrong QR code, city mismatch, screen glare, or unclosed trip locks — exact fixes when the subway gate won’t open.',
    updated: 'Dec 2026',
    rant: '“I held my Alipay QR code over the subway scanner and nothing happened — or it threw a Chinese error at the exit gate!”',
    why: 'Subway gates require each city’s dedicated Transport QR code (not your standard Alipay payment code), and optical turnstile scanners frequently fail on overly bright glare, active VPNs, or an unclosed previous ride.',
    quickSteps: [
      'Open Alipay → Transport (出行) and confirm the city at the top matches the exact city you are in.',
      'Use the city Metro QR code inside Transport — NOT your regular Pay/Receive QR code.',
      'Turn OFF any VPN, and slightly lower screen brightness or tilt your phone away from overhead glare.',
      'Stuck at an exit gate? Walk to the station Service Center (客服中心) so staff can clear an unclosed trip.'
    ],
    fixes: [
      {
        heading: '1. Activate Each City’s Separate Transit Card',
        body: 'China’s metro systems are city-specific. Moving from Beijing to Shanghai or Shenzhen means switching the city at the top of Alipay → Transport and tapping Agree to activate that city’s free metro QR pass.'
      },
      {
        heading: '2. Fix Optical Scanner Glare in 2 Seconds',
        body: 'If the gate doesn’t beep at all, slightly lower your screen brightness and hold the phone 3–5 cm above the glass scanner at a slight angle — max brightness under bright station lights often washes out the QR pixels.'
      },
      {
        heading: '3. Clear an Unclosed Ride at the Service Booth',
        body: 'If a previous scan didn’t register your exit, Alipay may block your next ride. Show your screen at the station’s manned Service Center (客服中心) — staff will manually close the trip in 30 seconds. Backup: buy a single-ride token at the machine.'
      }
    ],
    chineseCard: {
      label: 'SHOW AT SUBWAY SERVICE CENTER (客服中心)',
      zh: '你好，我的支付宝乘车码刷不开闸机，麻烦帮我看一下是不是有未完成的行程，谢谢！',
      en: 'Hello, my Alipay metro QR code won’t open the gate — could you please check if there is an incomplete trip record? Thank you!'
    },
    relatedGuide: {
      href: '/en/transport/metro-bus/',
      label: 'Full guide: Taking the Metro & Bus in China →'
    },
    faqs: [
      {
        q: 'Why won’t my Alipay QR code scan at the Chinese subway gate?',
        a: 'The three most common causes are scanning your regular payment QR instead of the city-specific Transport QR, having the wrong city selected at the top of Alipay Transport, or screen glare washing out the scanner.'
      }
    ]
  },
  {
    slug: 'power-bank-3c-airport-security',
    cat: 'trains',
    catLabel: '🚄 Transport & Trains',
    title: 'China Airport Security Confiscating Your Power Bank (No 3C Logo)?',
    shortDesc: 'Why CAAC bans non-CCC power banks on domestic flights (even Anker/CE/FCC), 100Wh limits, and how to avoid losing a $70 battery.',
    updated: 'Dec 2026',
    rant: '“Security at Beijing/Shanghai airport took my brand-new Anker power bank before my domestic flight because it didn’t have a ‘3C’ logo on it!”',
    why: 'Under a Civil Aviation Administration of China (CAAC) safety rule that took effect on June 28, 2025, power banks without a clear China Compulsory Certification (CCC / 3C) mark printed directly on the body — or from recalled batches — are banned on mainland domestic flights. Foreign CE, FCC, or UL stamps do not count.',
    quickSteps: [
      'Flip your power bank over right now: look for the oval “CCC” mark printed directly on the casing (packaging or receipts don’t count).',
      'Check the rated capacity: under 100Wh (about 27,000mAh at 3.7V) needs no approval, 100–160Wh requires airline approval, over 160Wh is banned, max 2 per person, carry-on only.',
      'No 3C mark and flying domestically in China? Leave it at home and rent shared power banks (Meituan / Monster Charging) via Alipay for ¥3–5/hour instead.',
      'Caught at airport security? Ask about the airport’s SF Express (顺丰) courier desk or temporary storage before signing a voluntary surrender form.'
    ],
    fixes: [
      {
        heading: '1. Know When the 3C Rule Bites Hardest',
        body: 'The CAAC 3C rule strictly targets mainland China domestic flights and domestic transfers. If you fly international-only into and out of China (for example, London → Shanghai → London) and take high-speed trains between Chinese cities, railway security does not currently check for the 3C logo — though trains still strictly enforce clear, legible capacity/voltage markings (no faded, unlabeled, or damaged batteries) and a 100Wh limit.'
      },
      {
        heading: '2. Skip Packing a Foreign Battery — Rent or Buy Locally',
        body: 'Shared power bank kiosks (Meituan, Monster Charging, Energy Monster) sit inside nearly every café, mall, and convenience store in China. Scan with Alipay, pay ¥3–5 per hour, and return it at any matching kiosk. Or pick up a 3C-marked 10,000mAh power bank at a Chinese electronics shop or JD/Meituan for ¥70–120.'
      },
      {
        heading: '3. Save an Expensive Battery at the Airport',
        body: 'Don’t immediately toss a $80 power bank into the bin. Major Chinese airports (Beijing Capital/Daxing, Shanghai Pudong/Hongqiao, Guangzhou, Chengdu) often have an SF Express (顺丰) counter or short-term left-luggage desk near security where you can mail a non-recalled battery to your hotel or pick it up on return.'
      }
    ],
    chineseCard: {
      label: 'SHOW AT AIRPORT SECURITY IF YOUR POWER BANK IS FLAGGED',
      zh: '你好，这个充电宝没有3C标识。请问机场附近可以办理【顺丰快递寄回酒店】或者【暂存服务】吗？谢谢！',
      en: 'Hello, my power bank doesn’t have a 3C logo. Is there an SF Express counter nearby to mail it to my hotel, or a temporary storage service? Thank you!'
    },
    relatedGuide: {
      href: '/en/life/packing-guide/',
      label: 'Full guide: China Packing Checklist & Electronics Rules →'
    },
    faqs: [
      {
        q: 'Do CE, FCC, or UL certifications count instead of China’s 3C mark?',
        a: 'No. For mainland China domestic flights under the June 28, 2025 CAAC notice, the physical CCC (3C) logo must be clearly visible on the power bank casing itself.'
      },
      {
        q: 'Are non-3C power banks allowed on Chinese high-speed trains?',
        a: 'Yes, for now. China Railway (12306) has confirmed that train security does not enforce CAAC’s domestic flight 3C mark — instead, railway security strictly checks two things: clearly legible capacity/voltage markings on the casing (no worn-off or unlabeled batteries) and a 100Wh (about 27,000mAh) single-battery limit.'
      }
    ]
  },
  {
    slug: 'wechat-friend-verification-blocked',
    cat: 'apps',
    catLabel: '📱 Apps & eSIM',
    title: 'WeChat Blocked or Stuck on “Ask a Friend to Scan QR Code”?',
    shortDesc: 'How to register & warm up WeChat weeks before China so you don’t get blocked, official unblock/appeal steps, and what to do if locked out.',
    updated: 'Dec 2026',
    rant: '“I registered WeChat right before my China trip, got hit with a QR verification wall — or got blocked two days after landing!”',
    why: 'Unlike Chinese mobile numbers (which are real-name registered by law), most overseas prepaid SIMs and VoIP numbers are anonymous. To stop automated spam farms, WeChat screens new overseas signups right at the gate and aggressively freezes brand-new accounts (<14 days old) that suddenly jump IPs, swap SIMs, or start scanning/adding people rapidly.',
    quickSteps: [
      'Register as soon as you decide to visit China (at least 2–4 weeks early) on plain home Wi-Fi with VPN OFF and your real carrier mobile number — never wait until the night before your flight.',
      'Warm up the account naturally before flying: add 1–2 real friends or travel companions, chat normally over a few days, and link your bank card calmly so WeChat sees normal human activity.',
      'Hit the QR screen during signup? Try “Verify via Payment Card” if shown, or ask a real friend/colleague whose WeChat is 6+ months old (never post your QR publicly or pay unblock services — that triggers permanent bans).',
      'Already blocked? Run the in-app unblock flow (SMS / card / friend assist) or submit an official appeal at help.wechat.com with your phone number and screenshot (~3 business days).'
    ],
    fixes: [
      {
        heading: '1. The Best Fix Is Prevention: Register Early & Warm Up Your Account',
        body: 'Most travel bans happen to brand-new accounts (<14 days old) created right before departure. As soon as you book your China trip, register WeChat on your home network (VPN off, real carrier SIM — no Google Voice/VoIP), add your travel partner or a friend, and exchange a few normal messages over 2–3 weeks. An aged, naturally used account rarely gets flagged when you land and switch to a China eSIM.'
      },
      {
        heading: '2. Stuck on Signup QR vs. Already Blocked: Know the Exact Unblock Rules',
        body: 'For a brand-new signup, your account doesn’t exist yet — so any eligible user (registered 6+ months, in good standing, within the 1/month · 2/6-month · 3/year helper quota) can scan your QR without being on your friend list. If an already-active overseas account gets blocked later and asks for Unblock Assist, an overseas helper still doesn’t need to be your friend, but a mainland China helper MUST already be on your friend list.'
      },
      {
        heading: '3. Submit an Official Appeal via WeChat Help Center (help.wechat.com)',
        body: 'If self-service unblock fails (common when a <14-day account is frozen), do not pay third-party “unblock” services. Submit an official manual review ticket via In-App Help & Feedback or help.wechat.com with your country code, phone number, and a screenshot of the restriction screen — WeChat support typically replies within ~3 working days.'
      }
    ],
    relatedGuide: {
      href: '/en/payment/setup-wechat/',
      label: 'Full guide: Setting Up WeChat & WeChat Pay for Foreigners →'
    },
    faqs: [
      {
        q: 'Why won’t strangers on Reddit scan my WeChat verification QR code?',
        a: 'WeChat ties the helper’s account standing to the new account they vouch for, and limits each user to 1 verification per month (3 per year). Real users avoid risking their daily account for strangers.'
      },
      {
        q: 'How early should I register WeChat before flying to China?',
        a: 'Register at least 2–4 weeks before departure on your normal home network (VPN off), add 1–2 real friends or travel companions, and send normal messages so your account passes the fragile 14-day new-account window before you switch SIMs or cross borders.'
      }
    ]
  },
  {
    slug: 'nia-online-arrival-card-qr-error',
    cat: 'visa',
    catLabel: '🛂 Visa & Entry',
    title: 'China Online Arrival Card QR Code Expired, Failing, or Missing Your Port?',
    shortDesc: 'Why the NIA digital arrival card QR expires in 24 hours, Hong Kong West Kowloon port quirk, UK dropdown bug, and airport paper fallback.',
    updated: 'Dec 2026',
    rant: '“I filled out China’s online arrival card two days before my flight and the QR expired on landing — or the site won’t let me pick Hong Kong West Kowloon or scan my passport!”',
    why: 'China’s National Immigration Administration (NIA) digital arrival card QR code is only valid for 24 hours from submission. On top of that, its OCR passport scanner rejects wide/glare photos, and land/rail checkpoints from Hong Kong are nested under Guangdong → Shenzhen rather than Hong Kong.',
    quickSteps: [
      'Use only the official NIA portals: s.nia.gov.cn, the NIA 12367 app, or the NIA 12367 mini-program inside Alipay/WeChat.',
      'Submit it within 24 hours of reaching immigration (ideally 1–2 hours before landing or at the airport Wi-Fi) — QR codes expire after 24 hours.',
      'Entering via Hong Kong West Kowloon high-speed rail or Shenzhen land borders? Pick Province: Guangdong → City: Shenzhen first, then choose your checkpoint.',
      'Site glitching or OCR refusing your passport? Don’t panic — physical paper arrival cards and self-service kiosks are still available right before immigration counters.'
    ],
    fixes: [
      {
        heading: '1. Beat the 24-Hour QR Expiry & Save an Offline Screenshot',
        body: 'Filling out the online arrival card 3 days ahead wastes your time because the generated QR code expires after 24 hours. Complete it on departure day or after landing, then take an immediate screenshot in case airport cellular signal drops inside the immigration hall.'
      },
      {
        heading: '2. Fix the Two Classic Form Quirks (Hong Kong Rail & Country Name)',
        body: 'Two UI quirks trip up thousands of travelers: (a) if you are taking the high-speed train from Hong Kong West Kowloon Station, select Guangdong → Shenzhen to find the port; (b) if you can’t find the UK under “U”, scroll to “The United Kingdom” under “T”. For passport scan errors, crop tightly around the photo page in portrait orientation on a plain desk.'
      },
      {
        heading: '3. Know When You Can Skip It (or Use the Paper Backup)',
        body: 'You do NOT need an arrival card if you hold a Chinese Foreign Permanent Resident ID Card, are on an eligible 24-hour direct air transit staying strictly inside the restricted transit zone, or use automated E-channels. And if the website throws an error, simply grab a physical blue paper arrival card or use the airport kiosk before joining the queue.'
      }
    ],
    chineseCard: {
      label: 'SHOW AT IMMIGRATION HALL IF ONLINE QR FAILS',
      zh: '你好，我在网上填的电子入境卡二维码打不开/过期了，请问纸质入境卡或者自助填表机在哪里？谢谢！',
      en: 'Hello, my online arrival card QR code won’t open or expired — where can I find a paper arrival card or self-service kiosk? Thank you!'
    },
    relatedGuide: {
      href: '/en/visa/arrival-card/',
      label: 'Full guide: China Arrival Card Step-by-Step (Digital & Paper) →'
    },
    faqs: [
      {
        q: 'How early can I fill out China’s online arrival card before flying?',
        a: 'Fill it out within 24 hours of clearing Chinese immigration. The NIA digital arrival card QR code expires 24 hours after generation, so completing it right before boarding or upon landing is safest.'
      },
      {
        q: 'What if the NIA online arrival card website crashes when I land in China?',
        a: 'Nothing bad happens. Physical paper arrival cards and touch-screen kiosks remain available in the immigration hall at all major Chinese airports and land checkpoints.'
      }
    ]
  },
  {
    slug: 'forbidden-city-tickets-sold-out-foreigner',
    cat: 'trains',
    catLabel: '🚄 Trains & Tickets',
    title: 'Forbidden City Tickets “Sold Out” Online? Foreign Passport Workarounds',
    shortDesc: 'The exact 7-day 20:00 Beijing Time drop, Monday closure, why there is no regular walk-up box office, and realistic backups.',
    updated: 'Dec 2026',
    rant: '“I checked the Forbidden City website 5 days before my Beijing trip and every single slot is sold out — and the WeChat mini-program asks for a Chinese phone number!”',
    why: 'The Palace Museum abolished regular on-site box offices and sells tickets strictly via real-name advance booking, released 7 days ahead at 20:00 (8:00 PM) Beijing Time. Peak dates sell out in minutes, and the museum is closed every Monday (except statutory holidays).',
    quickSteps: [
      'Set an alarm for 19:55 Beijing Time exactly 7 days before your visit and pre-register on the official English site (bookingticket.dpm.org.cn) with your exact passport name and number.',
      'Double-check the calendar: the Forbidden City is CLOSED every Monday (except public holidays), and there is NO regular same-day ticket window.',
      'Missed the official drop? Check authorized foreign allocations on Trip.com or Klook, or book a licensed small-group tour that bundles confirmed admission.',
      'Already in Beijing and completely out of options? As a last resort only, the Meridian Gate East Comprehensive Service Window sometimes offers humanitarian on-site assistance for foreign passport holders facing digital payment barriers around 8:30 AM — strictly subject to remaining quota, with zero guarantee (almost impossible on weekends, summer, or holidays).'
    ],
    fixes: [
      {
        heading: '1. Book at 20:00 Beijing Time Sharp on the Official English Portal',
        body: 'Skip lookalike agencies and create your account ahead of time on bookingticket.dpm.org.cn (English). Enter your name and passport number character-for-character as printed on the machine-readable bio page. Your physical passport IS your ticket — photos or photocopies are rejected at the gate.'
      },
      {
        heading: '2. Enter via Donghuamen to Skip Tiananmen Square Reservation',
        body: 'Tiananmen Square requires its own separate advance reservation and heavy security queue. If you only want to visit the Forbidden City, walk along the moat from Donghuamen (东华门 / East Flowery Gate) straight to the Meridian Gate (午门) entrance — no separate Tiananmen Square booking needed.'
      },
      {
        heading: '3. Last-Resort Service Desk (No Guarantee) & ¥2 Panoramic Backup',
        body: 'Officially, the Forbidden City does not sell same-day walk-up tickets — never plan your trip around buying at the gate. In practice, foreign travelers who genuinely cannot use Chinese apps have occasionally received emergency assistance at the Meridian Gate East Comprehensive Service Window (午门东侧综合服务窗口) right at 8:30 AM with an original passport, only if daily quota remains (expect a “no” during summer, weekends, and public holidays). If it’s completely full, cross the north street to Jingshan Park (¥2) for the best panoramic view overlooking the entire palace.'
      }
    ],
    chineseCard: {
      label: 'SHOW AT MERIDIAN GATE (午门) VISITOR SERVICE DESK',
      zh: '你好，我是外国游客，没有中国手机号，网上预约遇到了困难。我带了护照原件，请问今天现场还能协助办理故宫门票吗？谢谢！',
      en: 'Hello, I am a foreign visitor without a Chinese phone number and had trouble booking online. I brought my original passport — is it possible to get assistance with a Forbidden City ticket today? Thank you!'
    },
    relatedGuide: {
      href: '/en/cities/beijing-guide/',
      label: 'Full guide: Beijing Travel Guide & Must-Know Logistics →'
    },
    faqs: [
      {
        q: 'What time do Forbidden City tickets go on sale?',
        a: 'Tickets release exactly 7 days in advance at 20:00 (8:00 PM) Beijing Time (UTC+8) on the official Palace Museum portal (bookingticket.dpm.org.cn). Remember the museum is closed every Monday except statutory holidays.'
      },
      {
        q: 'Do I need a separate Tiananmen Square reservation to enter the Forbidden City?',
        a: 'No, as long as you walk to the Meridian Gate (午门) via the side moat path from Donghuamen (东华门) or Xihuamen instead of walking through Tiananmen Square.'
      }
    ]
  }
];
