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
  }
];
