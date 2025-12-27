function generateRandomNumber(num) {            // Gets # from 0 -> num - 1
    return Math.floor(Math.random() * num)
  }


const commonAncestries = ['n orc', 'n elf', ' human', ' dwarf', ' gnome', ' goblin', ' beastfolk', 'rare'];
const rareAncestries = [' birdfolk', ' lizardfolk', ' troll', ' plantfolk', 'n automata', ' slime', ' bugfolk', 'n alien', ' fungi', ' merfolk', ' kobold'];
const archetypes = ['warrior', 'barbarian', 'fighter', 'ranger', 'rogue', 'bard', 'druid', 'wizard', 'sorcerer', 'cleric'];
const backgrounds = ['n artisan', 'n artist', ' soldier', ' scholar', 'n outcast', ' hermit', ' noble', ' merchant', 'n acolyte'];
const personalityTraits = ['straightforward', 'analytical', 'secretive', 'hedonistic', 'affectionate', 'reclusive', 'machiavellian', 'naive', 'cowardly', 'valiant', 'cheerful', 'prudish', 'stubborn', 'greedy', 'temperamental', 'resentful', 'suspicious', 'mischievous'];

function getRandomAncestry () {
  let result = commonAncestries[generateRandomNumber(commonAncestries.length)];
  if (result === 'rare') {
    result = rareAncestries[generateRandomNumber(rareAncestries.length)];
  } 
  return result;
}

function getRandomPersonality () {
  let result = [];
  let numOfTraits = generateRandomNumber(3) + 1;    // min 1
  while (result.length < numOfTraits) {
    let traitIndex = generateRandomNumber(personalityTraits.length);
    if(!result.includes(personalityTraits[traitIndex])) {
      result.push(personalityTraits[traitIndex]);
    }
  }
  return result;
}

function getRandomCharacter () {
  return { 
    ancestry : getRandomAncestry(), 
    archetype : archetypes[generateRandomNumber(archetypes.length)], 
    background : backgrounds[generateRandomNumber(backgrounds.length)], 
    personality : getRandomPersonality(),
    presentation () {
      let profile = `your character is a${this.ancestry} ${this.archetype}, they come from a${this.background} background and their personality is`;

      for (let i = 0; i < this.personality.length; i++){
        if (i + 1 === this.personality.length) {
          profile = profile + ` ${this.personality[i]}.`;
        } else if (i + 1 === this.personality.length - 1) {
          profile = profile + ` ${this.personality[i]} and`;
        } else {
          profile = profile + ` ${this.personality[i]},`;
        };
      };  
      console.log(profile);
    }
  } 
};

let x = getRandomCharacter();
x.presentation();
