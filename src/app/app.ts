import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Ability, Champion } from './champion.model';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('lol-attacker-game');
  
  dravenAbilites: Ability[] = [{
    id: 1,
    name: "Throw Axe",
    damage: 10,
    cooldown: 10,
    reamingCooldown: 0,
    manaCost: 10,
    image: "DravenQ.png"
  }, 
  {
    id: 2,
    name: "Spinning Axe",
    damage: 15,
    cooldown: 0,
    reamingCooldown: 0,
    manaCost: 30,
    image: "DravenW.png"
  },
  {
    id: 3,
    name: "Charging blade",
    damage: 20,
    cooldown: 5,
    reamingCooldown: 0,
    manaCost: 20,
    image: "DravenE.png"
  }, 
  {
    id: 4,
    name: "Death's Dance",
    damage: 30,
    cooldown: 15,
    reamingCooldown: 0,
    manaCost: 40,
    image: "DravenR.png"
  }
  ]

  Draven = new Champion(1, "Draven", 100, 100, 20, this.dravenAbilites,false,100,100);

  EzrealAbilites: Ability[] = [{
    id: 1,
    name: "Energized attack",
    damage: 10,
    cooldown: 3,
    reamingCooldown: 0,
    manaCost: 15,
    image: "EzrealQ.png"
  },
  {
    id: 2,
    name: "Mystic Shot",
    damage: 15,
    cooldown: 5,
    reamingCooldown: 0,
    manaCost: 20,
    image: "EzrealW.png"
  },
  {
    id: 3,
    name: "Arcane Shift",
    damage: 20,
    cooldown: 10,
    reamingCooldown: 0,
    manaCost: 30,
    image: "EzrealE.png"
  },
  {
    id: 4,
    name: "Rising Spell Force",
    damage: 30,
    cooldown: 15,
    reamingCooldown: 0,
    manaCost: 40,
    image: "EzrealR.png"
  }
  ]

  Ezreal = new Champion(2, "Ezreal", 100, 100, 20, this.EzrealAbilites,false,100,100);
}
