# Changelog

## Version 2.0.0 - Enhanced Edition (2026-02-01)

### 🎮 Major Features Added

#### Starting Camp Selection
- Players can now start at 6 different camps:
  - ⛺ Basecamp (Level 1)
  - 🏕️ Camp I (Level 25)
  - 🏔️ Camp II (Level 50)
  - 🗻 Camp III (Level 75)
  - ⛰️ Camp IV (Level 100)
  - 🏔️ Camp V (Level 125)
- Difficulty automatically adjusts to selected starting level

#### Enhanced Difficulty Scaling
- **Faster progression**: Timer now scales from 10s to 3s (previously 8s to 2.5s)
- **Dynamic time allocation**: Minimum 1 second per 5 letters in word
- **Smarter difficulty curve**: Uses power curve for more aggressive scaling

#### Improved Game Mechanics

**Normal Mode:**
- 🔗 Renamed "Lives" to "Carabiners" (thematically appropriate!)
- New carabiner icon (detailed SVG sprite)
- Wrong letters no longer stay in textbox - immediate correction required
- Each wrong keystroke:
  - Triggers UI shake animation
  - Reduces remaining time by 10%
- Losing a carabiner drops you one level (adds strategic depth)

**Free Solo Mode:**
- Unchanged - still instant death on wrong keystroke
- For the brave and precise!

#### Climber Titles System
- 150 unique, creative titles for each level
- Progression through ranks:
  - Levels 1-25: Beginner/Rookie titles
  - Levels 26-50: Amateur/Intermediate titles  
  - Levels 51-75: Advanced/Expert titles
  - Levels 76-100: World-Class titles
  - Levels 101-120: Legendary/Divine titles
  - Levels 121-149: Sherpa titles (escalating ranks)
  - Level 150: "SUMMIT LEGEND"
- Titles displayed during level completion achievements
- Adds personality and accomplishment feeling

#### Timer Improvements
- Timer now pauses during achievement pop-ups
- Prevents unfair time loss during celebrations
- Resumes automatically when continuing

### 🎨 Visual Enhancements

#### Fixed Mountain Sprite
- Completely rebuilt mountain SVG
- Added proper layering (background, middle, main peaks)
- Enhanced rock textures with detail lines
- Improved snow cap with gradient shading
- Added realistic snow patches at various elevations
- Summit flag now clearly visible
- Better visibility and depth perception

#### Detailed Climber Sprites
- Normal Mode climber:
  - More detailed helmet with headlamp
  - Visible harness with X-straps pattern
  - Multiple carabiners on harness
  - Chalk bag with texture
  - Crampons on boots with spikes
  - Rope in hands
  - Realistic gear proportions

- Free Solo climber:
  - Wild hair with headband (no helmet!)
  - Fierce facial expression
  - Athletic tank top
  - Minimal gear (small chalk bag only)
  - Specialized climbing shoes
  - Sweat drops for intensity
  - Muscular definition

#### New Carabiner Icon
- Professional-grade SVG carabiner
- Metallic gradient (blue tones)
- Visible gate and locking mechanism
- 3D highlights and shadows
- Smooth animation when lost

### 🏗️ Technical Improvements

- Refactored game state management
- Added `startLevel` tracking
- Improved input handling with immediate wrong-letter rejection
- Enhanced timer calculation functions
- Better pause/resume timer system
- Optimized sprite rendering
- Improved CSS animations

### 📱 User Experience

- Camp selection buttons with hover effects
- Clear visual feedback on all interactions
- Responsive grid layout for camp options
- Mobile-optimized camp selection (2-column on small screens)
- Smoother level transitions
- Better achievement presentation

### 🐛 Bug Fixes

- Fixed mountain sprite not displaying correctly
- Resolved timer sync issues
- Corrected carabiner count display
- Fixed level progression after carabiner loss
- Improved mobile touch handling

---

## Version 1.0.0 - Initial Release

### Features
- Two game modes (Normal and Free Solo)
- 150 levels with progressive difficulty
- Themed word categories
- Power-ups at levels 50, 100, 150
- Leaderboards for both modes
- PWA support with offline capability
- Detailed sprites and animations
- Professional UI design

---

**Full commit history**: https://github.com/paladinv/Typing-Dyno/commits/main
