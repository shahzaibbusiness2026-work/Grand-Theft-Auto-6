/**
 * GTA 6's Metascore fell from 99 to 98 on 10 Dec 2026. These news articles
 * still stated the 99 as current. Each pair is [old wording, new wording]; a
 * pair does nothing once that wording has been edited in the CMS.
 */
export const SCORE_CORRECTIONS: Record<string, readonly (readonly [string, string])[]> = {
  "gta-6-sam-houser-statement-launch": [
    [
      "GTA 6 holds a [99 on Metacritic from 153 critics]",
      "GTA 6 opened with a [99 on Metacritic from 153 critics]"
    ],
    [
      "The 99 ties The Legend of Zelda: Ocarina of Time for the highest Metascore any game has ever received",
      "At the time, the 99 tied The Legend of Zelda: Ocarina of Time for the highest Metascore any game had received. It has been 98 since 10 December"
    ]
  ],
  "gta-6-soundtrack-the-album-out-now": [
    [
      "has the 99 Metascore breakdown",
      "has the full Metascore breakdown"
    ]
  ],
  "gta-6-live-new-zealand-global-rollout-begins": [
    [
      "GTA 6 holds a [99 on Metacritic from 159 critic reviews]",
      "GTA 6 opened with a [99 on Metacritic from 159 critic reviews]"
    ],
    [
      "It ties The Legend of Zelda: Ocarina of Time for the highest Metascore any game has ever received",
      "At launch it tied The Legend of Zelda: Ocarina of Time for the highest Metascore any game had received. It has been 98 since 10 December"
    ]
  ],
  "gta-6-national-library-france": [
    [
      "a 99 on Metacritic, the highest in the series' history",
      "a 98 on Metacritic, level with GTA IV for the best in the series"
    ]
  ],
  "gta-6-launch-bugs": [
    [
      "the reviews are about as strong as they get: a [99 on Metacritic](/news/gta-6-review-scores-metacritic-99), tied for the highest score in the site's history",
      "the reviews were about as strong as they get: a [99 on Metacritic at launch](/news/gta-6-review-scores-metacritic-99), now 98"
    ],
    [
      "launched on time in every region and holds a 99 on Metacritic",
      "launched on time in every region and holds a 98 on Metacritic"
    ]
  ],
  "gta-6-ps5-update-required-firmware-14-23": [
    [
      "a 99 on Metacritic, the joint-highest score any game has ever received",
      "a 99 on Metacritic at launch, and 98 since 10 December"
    ]
  ],
  "gta-6-breaks-game-launch-streaming-record": [
    [
      "GTA 6 holds a 99 on Metacritic from 159 critic reviews",
      "GTA 6 opened with a 99 on Metacritic from 159 critic reviews"
    ],
    [
      "Our review roundup — GTA 6 scores 99 on Metacritic",
      "Our review roundup, with the current Metacritic score"
    ]
  ],
  "gta-6-fps-performance": [
    [
      "records a 99 Metascore, with",
      "records a 98 Metascore, with"
    ]
  ],
  "gta-6-plagiarism-accusation": [
    [
      "the game holds a [99 on Metacritic from 159 PS5 critics]",
      "the game opened with a [99 on Metacritic from 159 PS5 critics]"
    ]
  ],
  "gta-6-drug-supply-chain": [
    [
      "GTA 6 holds a [99 on Metacritic from 159 PS5 critics]",
      "GTA 6 opened with a [99 on Metacritic from 159 PS5 critics]"
    ]
  ],
  "gta-6-banned-in-jordan": [
    [
      "tracks the 99 Metascore",
      "tracks the Metascore"
    ]
  ],
  "gta-6-ps-plus-premium-cloud-streaming": [
    [
      "[GTA 6 review scores: 99 on Metacritic]",
      "[GTA 6 review scores]"
    ]
  ],
  "gta-6-jason-lucia-son-twist": [
    [
      "tracks the 99 on Metacritic",
      "tracks the 98 on Metacritic"
    ]
  ],
  "gta-6-album-billboard-200-number-1": [
    [
      "The game sits at 99 on Metacritic",
      "The game sits at 98 on Metacritic"
    ]
  ],
  "gta-6-players-voice-vote": [
    [
      "the game is still the story of the year: a 99 on Metacritic",
      "the game is still the story of the year: a launch score of 99 on Metacritic"
    ]
  ],
  "gta-6-gamesradar-game-of-the-year": [
    [
      "On Metacritic the game holds a 99 from 158 critic reviews, the highest score of the year, with no mixed or negative reviews among them",
      "On Metacritic the game holds a 98, after opening at 99"
    ]
  ],
  "gta-6-playtime-40-percent-circana": [
    [
      "a 99 on Metacritic, the sales records above",
      "a 98 on Metacritic, the sales records above"
    ]
  ],
  "gta-6-time-best-game-of-2026": [
    [
      "[GTA 6 holds a 99 on Metacritic]",
      "[GTA 6 held a 99 on Metacritic at the time]"
    ]
  ],
  "gta-6-day-one-sales-3-79-billion": [
    [
      "| Metacritic score | 99 | The highest-rated game of all time on the site, tied with Ocarina of Time |",
      "| Metacritic score | 98 | Opened at 99, tied with Ocarina of Time, and fell to 98 on 10 December |"
    ]
  ]
};
