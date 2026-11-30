const cheerio = require('cheerio');

// @desc    Scrape and analyze a Google Cloud Skills Boost public profile URL
// @route   POST /api/profile/scrape
// @access  Public
const scrapeProfile = async (req, res) => {
  try {
    const { profileUrl } = req.body;

    if (!profileUrl) {
      return res.status(400).json({ message: 'Profile URL is required' });
    }

    // Support Mock URL for easy testing & offline evaluations
    if (
      profileUrl.includes('mock') || 
      profileUrl.includes('test') || 
      !profileUrl.startsWith('http')
    ) {
      const mockSkillBadges = 8;
      const mockGameBadges = 4;
      const mockTriviaBadges = 3;
      const mockQuests = 6;
      // Trivia badges are Game Badges in Arcade (1 pt each)
      const totalGameBadges = mockGameBadges + mockTriviaBadges;
      const totalPoints = (mockSkillBadges * 0.5) + (totalGameBadges * 1);

      return res.json({
        success: true,
        name: 'Google Cloud Champion (Mock Account)',
        profileUrl,
        avatar: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
        memberSince: 'Joined 2024',
        labsCount: mockQuests,
        badgesCount: mockSkillBadges,
        skillBadgesCount: mockSkillBadges,
        gameBadgesCount: totalGameBadges,
        triviaBadgesCount: mockTriviaBadges,
        totalPoints,
        swagTier: totalPoints >= 45 ? 'Champion Swag Tier' : totalPoints >= 25 ? 'Premium Swag Tier' : totalPoints >= 10 ? 'Standard Swag Tier' : 'Novice Learner',
        badges: [
          // 8 Skill Badges (0.5 pt each = 4.0 pts)
          { title: 'Create and Manage Cloud Resources', type: 'badge', category: 'Skill Badge', earnedDate: 'May 10, 2024' },
          { title: 'Perform Foundational Infrastructure Tasks in Google Cloud', type: 'badge', category: 'Skill Badge', earnedDate: 'Jun 02, 2024' },
          { title: 'Build and Secure Networks in Google Cloud', type: 'badge', category: 'Skill Badge', earnedDate: 'Aug 12, 2026' },
          { title: 'Automate Data Tasks on Google Cloud', type: 'badge', category: 'Skill Badge', earnedDate: 'Aug 20, 2026' },
          { title: 'Deploy and Manage Cloud Applications', type: 'badge', category: 'Skill Badge', earnedDate: 'Sep 05, 2026' },
          { title: 'Engineer Data in Google Cloud', type: 'badge', category: 'Skill Badge', earnedDate: 'Sep 18, 2026' },
          { title: 'Build Google Cloud Infrastructure for AWS Professionals', type: 'badge', category: 'Skill Badge', earnedDate: 'Oct 01, 2026' },
          { title: 'Implement DevOps in Google Cloud', type: 'badge', category: 'Skill Badge', earnedDate: 'Oct 15, 2026' },

          // 4 Game Badges (1.0 pt each = 4.0 pts)
          { title: 'Level 1: Cloud Architecture Game', type: 'badge', category: 'Game Badge', earnedDate: 'Aug 01, 2026' },
          { title: 'Level 2: Data & Machine Learning Game', type: 'badge', category: 'Game Badge', earnedDate: 'Aug 15, 2026' },
          { title: 'Level 3: DevOps & Security Challenge', type: 'badge', category: 'Game Badge', earnedDate: 'Sep 01, 2026' },
          { title: 'Speed Run: Kubernetes Containers', type: 'badge', category: 'Game Badge', earnedDate: 'Sep 10, 2026' },

          // 3 Trivia Badges (1.0 pt each = 3.0 pts)
          { title: 'Arcade Trivia July 2026', type: 'badge', category: 'Game Badge', earnedDate: 'Jul 15, 2026' },
          { title: 'Arcade Trivia August 2026', type: 'badge', category: 'Game Badge', earnedDate: 'Aug 15, 2026' },
          { title: 'Arcade Trivia September 2026', type: 'badge', category: 'Game Badge', earnedDate: 'Sep 15, 2026' },

          // 6 Quests (0 pts)
          { title: 'Google Cloud Essentials (Quest)', type: 'lab', category: 'Quest' },
          { title: 'Baseline: Infrastructure', type: 'lab', category: 'Quest' },
          { title: 'Baseline: Data, ML, AI', type: 'lab', category: 'Quest' },
          { title: 'Cloud Engineering', type: 'lab', category: 'Quest' },
          { title: 'Networking in the Google Cloud', type: 'lab', category: 'Quest' },
          { title: 'Security in Google Cloud', type: 'lab', category: 'Quest' }
        ]
      });
    }

    // Real profile scraping
    try {
      const response = await fetch(profileUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
          'Cache-Control': 'no-cache',
          'Sec-Ch-Ua': '"Chromium";v="124", "Google Chrome";v="124"',
          'Sec-Ch-Ua-Mobile': '?0',
          'Sec-Ch-Ua-Platform': '"Windows"',
          'Sec-Fetch-Dest': 'document',
          'Sec-Fetch-Mode': 'navigate',
          'Sec-Fetch-Site': 'none',
          'Sec-Fetch-User': '?1',
          'Upgrade-Insecure-Requests': '1'
        }
      });

      if (!response.ok) {
        if (response.status === 403) {
          return res.status(403).json({
            message: 'Google Cloud Skills Boost returned 403 Forbidden. Please ensure your profile is public in Skills Boost account settings or test with "mock".'
          });
        }
        if (response.status === 404) {
          return res.status(404).json({
            message: 'Profile Not Found: The profile link returned 404. Please check your unique public profile URL.'
          });
        }
        return res.status(response.status).json({ 
          message: `Google Skills Boost request failed: HTTP ${response.status}. Verify your profile is set to public.` 
        });
      }

      const html = await response.text();
      const $ = cheerio.load(html);

      // Extract User Name
      let name = $('h1').first().text().trim() || 
                 $('.ql-display-4').first().text().trim() || 
                 $('.ql-headline-1').first().text().trim() || 
                 'Arcade Member';
                 
      name = name.replace(/\s+/g, ' ');

      // Extract Avatar URL
      let avatar = $('img.public-profile__avatar').attr('src') || 
                   $('.profile-avatar img').attr('src') || 
                   'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';

      // Extract Member Since
      let memberSince = $('.public-profile__member-since').text().trim() || 
                        $('span:contains("Member since")').text().trim() || 
                        'Google Cloud Learner';

      const badges = [];
      let skillBadgesCount = 0;
      let gameBadgesCount = 0;
      let triviaBadgesCount = 0;
      let questsCount = 0;
      let usedFallbackParser = false;

      const badgeContainers = $('.profile-badge, .public-profile-badge, .badge-item, div[class*="badge"]');

      if (badgeContainers.length > 0) {
        badgeContainers.each((idx, el) => {
          const $el = $(el);

          const fullContainerText = $el.text().replace(/\s+/g, ' ').trim();

          const badgeText = $el.find('.ql-subheading-1, .ql-title-medium, .ql-body-2, .public-profile-badge__name, span, p').first().text().trim() ||
                            fullContainerText.slice(0, 140);

          const dateText = $el.find('.public-profile-badge__date, .ql-caption-1, span:contains("Earned"), span:contains("20")').text().trim() || null;

          if (badgeText && badgeText.length > 2 && !badges.some(b => b.title.toLowerCase().trim() === badgeText.toLowerCase().trim())) {
            const lowerAll = fullContainerText.toLowerCase();
            const imgSrc = $el.find('img').attr('src')?.toLowerCase() || '';
            const imgAlt = $el.find('img').attr('alt')?.toLowerCase() || '';

            let category = 'Quest';
            let type = 'lab';

            const isSkillBadge = lowerAll.includes('skill badge') ||
                                 lowerAll.includes('skillbadge') ||
                                 imgSrc.includes('skill_badge') ||
                                 imgSrc.includes('skill-badge') ||
                                 imgSrc.includes('skillbadges') ||
                                 imgSrc.includes('completion_badge') ||
                                 imgSrc.includes('badges/skill') ||
                                 imgAlt.includes('skill badge') ||
                                 imgAlt.includes('skillbadge');

            const isTrivia = !isSkillBadge && (
                              lowerAll.includes('trivia') ||
                              imgSrc.includes('trivia') ||
                              imgAlt.includes('trivia')
            );

            const isGameBadge = !isSkillBadge && (
                                isTrivia ||
                                /\blevel\s*\d/i.test(lowerAll) ||
                                lowerAll.includes('speed run') ||
                                lowerAll.includes('speedrun') ||
                                lowerAll.includes('base camp') ||
                                lowerAll.includes('basecamp') ||
                                lowerAll.includes('game badge') ||
                                imgSrc.includes('game_badge') ||
                                imgSrc.includes('game-badge') ||
                                imgAlt.includes('game badge'));

            if (isSkillBadge) {
              category = 'Skill Badge';
              type = 'badge';
              skillBadgesCount++;
            } else if (isGameBadge) {
              category = 'Game Badge';
              type = 'badge';
              gameBadgesCount++;
              if (isTrivia) triviaBadgesCount++;
            } else {
              category = 'Quest';
              type = 'lab';
              questsCount++;
            }

            badges.push({
              title: badgeText,
              type,
              category,
              earnedDate: dateText
            });
          }
        });
      } else {
        usedFallbackParser = true;

        $('span[class*="ql-subheading"], span[class*="ql-body"], p[class*="ql-body"]').each((idx, el) => {
          const text = $(el).text().trim();
          if (text.length > 5 && text.length < 120) {
            const lowerText = text.toLowerCase();
            let category = 'Quest';
            let type = 'lab';

            const isSkillBadge = lowerText.includes('skill badge') || lowerText.includes('skillbadge');
            const isTrivia = !isSkillBadge && lowerText.includes('trivia');
            const isGameBadge = !isSkillBadge && (
                                isTrivia ||
                                /\blevel\s*\d/i.test(lowerText) ||
                                lowerText.includes('speed run') ||
                                lowerText.includes('speedrun') ||
                                lowerText.includes('base camp') ||
                                lowerText.includes('basecamp') ||
                                lowerText.includes('game badge'));

            if (isSkillBadge) {
              category = 'Skill Badge';
              type = 'badge';
              skillBadgesCount++;
            } else if (isGameBadge) {
              category = 'Game Badge';
              type = 'badge';
              gameBadgesCount++;
              if (isTrivia) triviaBadgesCount++;
            } else {
              category = 'Quest';
              type = 'lab';
              questsCount++;
            }

            if (!badges.some(b => b.title.toLowerCase().trim() === text.toLowerCase().trim())) {
              badges.push({ title: text, type, category });
            }
          }
        });
      }

      const totalPoints = (skillBadgesCount * 0.5) + (gameBadgesCount * 1);

      let swagTier = 'Novice Learner';
      if (totalPoints >= 45) swagTier = 'Champion Swag Tier';
      else if (totalPoints >= 25) swagTier = 'Premium Swag Tier';
      else if (totalPoints >= 10) swagTier = 'Standard Swag Tier';

      res.json({
        success: true,
        name,
        avatar,
        memberSince,
        profileUrl,
        labsCount: questsCount,
        badgesCount: skillBadgesCount,
        skillBadgesCount,
        gameBadgesCount,
        triviaBadgesCount,
        totalPoints,
        swagTier,
        badges,
        lowConfidence: usedFallbackParser,
        warning: usedFallbackParser
          ? 'Could not find structured badge data on this profile page; counts were estimated from loose page text and may be inaccurate.'
          : null
      });

    } catch (fetchErr) {
      console.error('Fetch error during scraping:', fetchErr);
      res.status(500).json({ 
        message: `Unable to connect to Google Cloud Skills Boost. Details: ${fetchErr.message}` 
      });
    }

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  scrapeProfile
};
