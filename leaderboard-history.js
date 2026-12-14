// Append the completed week before replacing team data during the next Monday
// refresh. Earlier snapshots must remain intact so movement stays auditable.
const LEADERBOARD_SNAPSHOTS=[
  {
    week:"2026-09-22",
    dataThrough:"2026-09-19",
    participants:[
      {owner:"John",rank:1,invested:4320.83,modeledPayoutEV:5064.06,evVsCost:743.23,anyCfpPayoutProbability:99.97},
      {owner:"Robert A",rank:2,invested:4750,modeledPayoutEV:4720.50,evVsCost:-29.50,anyCfpPayoutProbability:96.69},
      {owner:"Bob",rank:3,invested:3245.83,modeledPayoutEV:3943.95,evVsCost:698.11,anyCfpPayoutProbability:99.88},
      {owner:"Freddie",rank:4,invested:4525,modeledPayoutEV:3832.89,evVsCost:-692.11,anyCfpPayoutProbability:97.99},
      {owner:"Dagem",rank:5,invested:4400,modeledPayoutEV:3245.95,evVsCost:-1154.05,anyCfpPayoutProbability:96.59},
      {owner:"Jake",rank:6,invested:3770.83,modeledPayoutEV:3079.80,evVsCost:-691.03,anyCfpPayoutProbability:99.31},
      {owner:"Josh B",rank:7,invested:2495,modeledPayoutEV:1986.59,evVsCost:-508.41,anyCfpPayoutProbability:69.36},
      {owner:"Adam",rank:8,invested:4125,modeledPayoutEV:1631.05,evVsCost:-2493.95,anyCfpPayoutProbability:61.20},
      {owner:"Ralph",rank:9,invested:1300,modeledPayoutEV:1606.97,evVsCost:306.97,anyCfpPayoutProbability:57.8},
      {owner:"Dave G",rank:10,invested:2262.5,modeledPayoutEV:963.62,evVsCost:-1298.88,anyCfpPayoutProbability:58.10},
      {owner:"Brent S",rank:11,invested:1025,modeledPayoutEV:540.48,evVsCost:-484.52,anyCfpPayoutProbability:69.25},
      {owner:"Jordan",rank:12,invested:300,modeledPayoutEV:282.04,evVsCost:-17.96,anyCfpPayoutProbability:24.3}
    ]
  },
  {
    week:"2026-09-28",
    dataThrough:"2026-09-26",
    participants:[
      {owner:"John",rank:1,invested:4320.83,modeledPayoutEV:5346.83,evVsCost:1026.00,anyCfpPayoutProbability:99.99},
      {owner:"Robert A",rank:2,invested:4750,modeledPayoutEV:4229.49,evVsCost:-520.51,anyCfpPayoutProbability:96.64},
      {owner:"Bob",rank:3,invested:3245.83,modeledPayoutEV:4069.28,evVsCost:823.45,anyCfpPayoutProbability:99.96},
      {owner:"Freddie",rank:4,invested:4525,modeledPayoutEV:4011.40,evVsCost:-513.60,anyCfpPayoutProbability:98.43},
      {owner:"Dagem",rank:5,invested:4400,modeledPayoutEV:3491.86,evVsCost:-908.14,anyCfpPayoutProbability:98.56},
      {owner:"Jake",rank:6,invested:3770.83,modeledPayoutEV:2959.11,evVsCost:-811.72,anyCfpPayoutProbability:99.44},
      {owner:"Adam",rank:7,invested:4125,modeledPayoutEV:2463.57,evVsCost:-1661.43,anyCfpPayoutProbability:77.51},
      {owner:"Ralph",rank:8,invested:1300,modeledPayoutEV:2059.52,evVsCost:759.52,anyCfpPayoutProbability:72.70},
      {owner:"Josh B",rank:9,invested:2495,modeledPayoutEV:1092.28,evVsCost:-1402.72,anyCfpPayoutProbability:44.16},
      {owner:"Dave G",rank:10,invested:2262.5,modeledPayoutEV:771.47,evVsCost:-1491.03,anyCfpPayoutProbability:59.94},
      {owner:"Brent S",rank:11,invested:1025,modeledPayoutEV:521.33,evVsCost:-503.67,anyCfpPayoutProbability:69.12},
      {owner:"Jordan",rank:12,invested:300,modeledPayoutEV:66.03,evVsCost:-233.97,anyCfpPayoutProbability:6.10}
    ]
  },
  {
    week:"2026-10-19",
    dataThrough:"2026-10-17",
    participants:[
      {owner:"John",rank:1,invested:4320.83,modeledPayoutEV:5535.61,evVsCost:1214.78,anyCfpPayoutProbability:100.00},
      {owner:"Freddie",rank:2,invested:4525,modeledPayoutEV:5314.81,evVsCost:789.81,anyCfpPayoutProbability:99.90},
      {owner:"Bob",rank:3,invested:3245.83,modeledPayoutEV:4029.45,evVsCost:783.61,anyCfpPayoutProbability:99.96},
      {owner:"Robert A",rank:4,invested:4750,modeledPayoutEV:3691.26,evVsCost:-1058.74,anyCfpPayoutProbability:94.16},
      {owner:"Dagem",rank:5,invested:4400,modeledPayoutEV:3658.34,evVsCost:-741.66,anyCfpPayoutProbability:99.34},
      {owner:"Jake",rank:6,invested:3770.83,modeledPayoutEV:3193.21,evVsCost:-577.62,anyCfpPayoutProbability:99.90},
      {owner:"Adam",rank:7,invested:4125,modeledPayoutEV:1445.13,evVsCost:-2679.87,anyCfpPayoutProbability:53.26},
      {owner:"Ralph",rank:8,invested:1300,modeledPayoutEV:1232.47,evVsCost:-67.53,anyCfpPayoutProbability:48.60},
      {owner:"Josh B",rank:9,invested:2495,modeledPayoutEV:1206.61,evVsCost:-1288.39,anyCfpPayoutProbability:57.37},
      {owner:"Dave G",rank:10,invested:2262.5,modeledPayoutEV:724.05,evVsCost:-1538.45,anyCfpPayoutProbability:74.68},
      {owner:"Brent S",rank:11,invested:1025,modeledPayoutEV:688.93,evVsCost:-336.07,anyCfpPayoutProbability:89.62},
      {owner:"Jordan",rank:12,invested:300,modeledPayoutEV:7.27,evVsCost:-292.73,anyCfpPayoutProbability:0.70}
    ]
  },
  {
    week:"2026-10-26",
    dataThrough:"2026-10-24",
    participants:[
      {owner:"John",rank:1,invested:4320.83,modeledPayoutEV:5772.78,evVsCost:1451.95,anyCfpPayoutProbability:100.00},
      {owner:"Freddie",rank:2,invested:4525.00,modeledPayoutEV:4988.97,evVsCost:463.97,anyCfpPayoutProbability:99.88},
      {owner:"Bob",rank:3,invested:3245.83,modeledPayoutEV:4222.13,evVsCost:976.30,anyCfpPayoutProbability:99.99},
      {owner:"Dagem",rank:4,invested:4400.00,modeledPayoutEV:4191.96,evVsCost:-208.04,anyCfpPayoutProbability:99.79},
      {owner:"Jake",rank:5,invested:3770.83,modeledPayoutEV:3338.50,evVsCost:-432.34,anyCfpPayoutProbability:99.95},
      {owner:"Robert A",rank:6,invested:4750.00,modeledPayoutEV:3023.64,evVsCost:-1726.36,anyCfpPayoutProbability:87.10},
      {owner:"Ralph",rank:7,invested:1300.00,modeledPayoutEV:1682.27,evVsCost:382.27,anyCfpPayoutProbability:62.80},
      {owner:"Adam",rank:8,invested:4125.00,modeledPayoutEV:1010.49,evVsCost:-3114.51,anyCfpPayoutProbability:38.60},
      {owner:"Brent S",rank:9,invested:1025.00,modeledPayoutEV:708.24,evVsCost:-316.76,anyCfpPayoutProbability:90.90},
      {owner:"Josh B",rank:10,invested:2495.00,modeledPayoutEV:627.05,evVsCost:-1867.95,anyCfpPayoutProbability:42.83},
      {owner:"Dave G",rank:11,invested:2262.50,modeledPayoutEV:395.26,evVsCost:-1867.24,anyCfpPayoutProbability:51.11},
      {owner:"Jordan",rank:12,invested:300.00,modeledPayoutEV:2.08,evVsCost:-297.92,anyCfpPayoutProbability:0.20}
    ]
  },
  {
    week:"2026-11-09",
    dataThrough:"2026-11-07",
    participants:[
      {owner:"John",rank:1,invested:4320.83,modeledPayoutEV:5736.66,evVsCost:1415.82,anyCfpPayoutProbability:100.00},
      {owner:"Freddie",rank:2,invested:4525.00,modeledPayoutEV:4817.07,evVsCost:292.07,anyCfpPayoutProbability:99.51},
      {owner:"Dagem",rank:3,invested:4400.00,modeledPayoutEV:4475.28,evVsCost:75.28,anyCfpPayoutProbability:99.96},
      {owner:"Bob",rank:4,invested:3245.83,modeledPayoutEV:4189.18,evVsCost:943.35,anyCfpPayoutProbability:100.00},
      {owner:"Robert A",rank:5,invested:4750.00,modeledPayoutEV:3962.96,evVsCost:-787.04,anyCfpPayoutProbability:93.49},
      {owner:"Ralph",rank:6,invested:1300.00,modeledPayoutEV:2721.56,evVsCost:1421.56,anyCfpPayoutProbability:92.50},
      {owner:"Jake",rank:7,invested:3770.83,modeledPayoutEV:2509.15,evVsCost:-1261.68,anyCfpPayoutProbability:99.55},
      {owner:"Josh B",rank:8,invested:2495.00,modeledPayoutEV:1094.67,evVsCost:-1400.33,anyCfpPayoutProbability:52.81},
      {owner:"Adam",rank:9,invested:4125.00,modeledPayoutEV:822.27,evVsCost:-3302.73,anyCfpPayoutProbability:42.08},
      {owner:"Dave G",rank:10,invested:2262.50,modeledPayoutEV:553.05,evVsCost:-1709.45,anyCfpPayoutProbability:52.56},
      {owner:"Brent S",rank:11,invested:1025.00,modeledPayoutEV:269.21,evVsCost:-755.79,anyCfpPayoutProbability:41.70},
      {owner:"Jordan",rank:12,invested:300.00,modeledPayoutEV:0.00,evVsCost:-300.00,anyCfpPayoutProbability:0.00}
    ]
  },
  {
    week:"2026-12-07",
    dataThrough:"2026-12-05",
    participants:[
      {owner:"Robert A",rank:1,invested:4750.00,modeledPayoutEV:7096.18,evVsCost:2346.18,anyCfpPayoutProbability:100.00},
      {owner:"Freddie",rank:2,invested:4525.00,modeledPayoutEV:6455.98,evVsCost:1930.98,anyCfpPayoutProbability:100.00},
      {owner:"John",rank:3,invested:4320.83,modeledPayoutEV:5735.64,evVsCost:1414.81,anyCfpPayoutProbability:100.00},
      {owner:"Dagem",rank:4,invested:4400.00,modeledPayoutEV:4948.48,evVsCost:548.48,anyCfpPayoutProbability:100.00},
      {owner:"Bob",rank:5,invested:3245.83,modeledPayoutEV:4319.19,evVsCost:1073.36,anyCfpPayoutProbability:100.00},
      {owner:"Jake",rank:6,invested:3770.83,modeledPayoutEV:2905.80,evVsCost:-865.03,anyCfpPayoutProbability:100.00},
      {owner:"Josh B",rank:7,invested:2495.00,modeledPayoutEV:2629.94,evVsCost:134.94,anyCfpPayoutProbability:100.00},
      {owner:"Dave G",rank:8,invested:2262.50,modeledPayoutEV:695.06,evVsCost:-1567.44,anyCfpPayoutProbability:100.00},
      {owner:"Adam",rank:9,invested:4125.00,modeledPayoutEV:0.00,evVsCost:-4125.00,anyCfpPayoutProbability:0.00},
      {owner:"Jordan",rank:10,invested:300.00,modeledPayoutEV:0.00,evVsCost:-300.00,anyCfpPayoutProbability:0.00},
      {owner:"Ralph",rank:11,invested:1300.00,modeledPayoutEV:0.00,evVsCost:-1300.00,anyCfpPayoutProbability:0.00},
      {owner:"Brent S",rank:12,invested:1025.00,modeledPayoutEV:0.00,evVsCost:-1025.00,anyCfpPayoutProbability:0.00}
    ]
  }
];
