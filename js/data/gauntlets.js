// Gauntlet config
// Define which trainers are part of back-to-back fights or gauntlets.
// Names are put next to the next trainer button.

// Example One, youd just copy and paste this. If you wanted more than two trainers you'd just do "Youngster Samuel", "Youngster Ian", "Youngster Bofa",
// Template: { name: "", trainers: ["", ""] }, 
var GAUNTLET_LIST = [
	{ name: "B2B", trainers: ["Team Rocket Grunt Slowpoke Well #3", "Team Rocket Grunt Slowpoke Well #4"] }, 
    { name: "Gauntlet", trainers: ["Pokefan Brandon", "Youngster Samuel", "Youngster Ian"] }, 
	{ name: "B2B", trainers: ["Beauty Samantha", "Lass Carrie"] }, 
	{ name: "B2B", trainers: ["Expert Hillary", "Expert Colette"] }, 
	{ name: "B2B", trainers: ["Cooltrainer Victoria", "Cooltrainer Bridget"] }, 
	{ name: "B2B", trainers: ["Mystery Man Eusine 1 Burned Tower", "Leader Morty 1 Burned Tower"] }, 
	{ name: "Gauntlet", trainers: ["Beauty Valerie", "Bird Keeper Toby", "Sailor Harry", "Lass Dana", "Policeman Dirk", "School Kid Chad", "Cooltrainer Olivia", "Cooltrainer Tully"] },
	{ name: "B2B", trainers: ["Sailor Eugene", "Lass Jenn"] },
	{ name: "B2B", trainers: ["Bird Keeper Peter", "Gentleman Neville"] },
	{ name: "B2B", trainers: ["Lass Linda", "Picnicker Cindy"] },
	{ name: "B2B2B", trainers: ["Cooltrainer Lizzie", "Cooltrainer Miranda", "Cooltrainer Gordo"] },
	{ name: "B2B", trainers: ["Black Belt Mikey", "Black Belt Raphael"] },
	{ name: "B2B", trainers: ["Camper Spencer", "Pokemaniac Ron"] },
	{ name: "B2B", trainers: ["Lass Lois", "Policeman Raymond"] },
	{ name: "Gauntlet", trainers: ["Pokemaniac Hank", "Pokefan Rex"] },
	{ name: "Gauntlet", trainers: ["Pokefan Allan", "Super Nerd Tom"] },
	{ name: "B2B", trainers: ["Cooltrainer Sam", "Cooltrainer Sid"] },
	{ name: "B2B", trainers: ["Team Rocket Grunt Rocket Hideout #3", "Team Rocket Grunt Rocket Hideout #4"] },
	{ name: "B2B", trainers: ["Team Rocket Grunt Rocket Hideout #5", "Team Rocket Grunt Rocket Hideout #6"] },
	{ name: "B2B2B", trainers: ["Team Rocket Grunt Rocket Hideout #13", "Team Rocket Grunt Rocket Hideout #14", "Team Rocket Grunt Rocket Hideout #15"] },
	{ name: "B2B", trainers: ["Castle Valet Darach", "Castle Royal Caitlin"] },
	{ name: "Split Gauntlet", trainers: ["Fisherman Martin", "Hiker Kenny", "Gentleman Alfred", "Policeman Warren", "Youngster Jimmy", "Pokefan Carter", "Juggler Trevor", "Psychic Herman"] },
	{ name: "Split Gauntlet", trainers: ["Camper Quentin", "School Kid Tommy", "Sailor Huey", "Hiker Timothy", "Bird Keeper Denis", "Sage Billy"] },
	{ name: "Split Gauntlet", trainers: ["Gentleman Preston", "Sailor Terrell", "Bird Keeper Theo", "Psychic Bailey", "Hiker Noland"] },
	{ name: "Split Gauntlet", trainers: ["Hiker Jim", "Sailor Kazu", "Gentleman Charles", "Policeman Joel", "Black Belt Kent", "Lass Connie", "School Kid Kipp", "Bird Keeper Johnny", "Fisherman Arnold", "Juggler Bob", "Psychic Boris", "Pokefan Dudley"] },
	{ name: "Split Gauntlet", trainers: ["Burglar Glenn", "Hiker Corey", "Sailor Lyle", "Bug Catcher Bill", "Psychic Ernest", "Beauty Ellen", "Youngster Joe", "Lass Laura", "Cooltrainer Lloyd", "Cooltrainer Shannon"] },
	{ name: "B2B", trainers: ["Leader Kanto Surge", "Leader Kanto Blaine"] },
	{ name: "B2B", trainers: ["Team Rocket Grunt Radio Tower #6", "Team Rocket Grunt Radio Tower #7"] },
	{ name: "B2B", trainers: ["Team Rocket Grunt Radio Tower #9", "Team Rocket Grunt Radio Tower #10"] },
	{ name: "B2B", trainers: ["Team Rocket Grunt Radio Tower #23", "Team Rocket Grunt Radio Tower #24"] },
	{ name: "B2B", trainers: ["Team Rocket Grunt Radio Tower #25", "Team Rocket Grunt Radio Tower #26"] },
	{ name: "B2B2B", trainers: ["Team Rocket Grunt Radio Tower #29", "Team Rocket Grunt Radio Tower #30", "Team Rocket Grunt Radio Tower #31"] },
	{ name: "B2B2B", trainers: ["Team Rocket Grunt Radio Tower #32", "Team Rocket Grunt Radio Tower #33", "Team Rocket Grunt Radio Tower #34"] },
	{ name: "B2B", trainers: ["Lass Iris", "Gentleman Drayden"] },
	{ name: "B2B", trainers: ["Cooltrainer Wanda", "Cooltrainer Cosmo"] },
	{ name: "Gauntlet", trainers: ["Cooltrainer Cybil", "Picnicker Debra", "Cooltrainer Kim P", "Cooltrainer Shego"] },
	{ name: "B2B2B2B2B", trainers: ["Cooltrainer Aimi", "Cooltrainer Estelle", "Cooltrainer Atlas", "Cooltrainer Dubu", "Cooltrainer Era"] },
	{ name: "B2B2B2B2B", trainers: ["Kimono Girl Zuki", "Kimono Girl Naoko", "Kimono Girl Miki", "Kimono Girl Sayo", "Kimono Girl Kuni"] },
	{ name: "Gauntlet", trainers: ["Psychic Gilbert", "Cooltrainer Reena", "Cooltrainer Blake"] },
	{ name: "B2B", trainers: ["Cooltrainer Lola", "Cooltrainer Mike"] },
	{ name: "Gauntlet", trainers: ["Cooltrainer Beth", "Cooltrainer Jake", "Cooltrainer Gaven", "Cooltrainer Joyce"] },
	{ name: "B2B2B", trainers: ["Cooltrainer Victor", "Cooltrainer Xerxes", "Cooltrainer Jacobi"] },
	{ name: "Gauntlet", trainers: ["Juggler Horton", "Cooltrainer Jared", "Medium Rebecca", "Psychic Franklin"] },
	{ name: "Elite Four", trainers: ["Elite Four Will Elite Four", "Elite Four Bugsy Elite Four", "Elite Four Koga Elite Four", "Elite Four Giovanni Elite Four", "Elite Four Bruno Elite Four", "Elite Four Jasmine Elite Four", "Elite Four Karen Elite Four", "Elite Four Morty 2 Elite Four", "Champion Lance Champion"] },
];

function trainerNamesMatch(gauntletName, setNameTrainer) {
	if (!gauntletName || !setNameTrainer) return false;
	var a = String(gauntletName).trim().replace(/\s+/g, " ");
	var b = String(setNameTrainer).trim().replace(/\s+/g, " ");
	if (a === b) return true;
	if (b.indexOf(a) === 0 && (b.length === a.length || b.charAt(a.length) === " ")) return true;
	if (a.indexOf(b) === 0 && (a.length === b.length || a.charAt(b.length) === " ")) return true;
	return false;
}

function getGauntletForTrainer(trainerName) {
	for (var g = 0; g < GAUNTLET_LIST.length; g++) {
		var entry = GAUNTLET_LIST[g];
		var trainers = entry.trainers;
		for (var i = 0; i < trainers.length; i++) {
			if (trainerNamesMatch(trainers[i], trainerName)) {
				return { name: entry.name, trainers: trainers };
			}
		}
	}
	return null;
}

function getGauntletTrainers(trainerName) {
	var gauntlet = getGauntletForTrainer(trainerName);
	if (gauntlet) {
		return gauntlet.trainers;
	}
	return [trainerName];
}