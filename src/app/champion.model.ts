export interface Ability {
    id:number;
    name:string;
    damage:number;
    cooldown:number;
    reamingCooldown:number;
    manaCost:number;
    image:string;
}


export class Champion {
    id: number;
    name: string;
    health: number;
    mana: number;
    maxHealth: number;
    maxMana: number;
    attackDamage: number;
    abilities: Ability[];    
    isDead: boolean;

    constructor(id: number, name: string, health: number, mana: number, attackDamage: number, abilities: Ability[], isDead: boolean, maxHealth: number, maxMana: number) {
        this.id = id;
        this.name = name;
        this.health = health;
        this.mana = mana;
        this.attackDamage = attackDamage;
        this.abilities = abilities.map(ability => ({...ability, reamingCooldown: ability.cooldown}));
        this.isDead = isDead;
        this.maxHealth = maxHealth;
        this.maxMana = maxMana;
    }


    basicAttack(target: Champion): void {
        if(this.isDead || target.isDead) {
            if(this.isDead) {
                throw new Error(`${this.name} is dead`);
            }
            if(target.isDead) {
                throw new Error(`${target.name} is dead`);
            }
        };
        
        target.health -= this.attackDamage;

        if(target.health <= 0) {
            console.log(`${target.name} is dead`);
            target.isDead = true;
        }
    }

    useAbility(ability: Ability, target: Champion): void {

        if(this.isDead || target.isDead) {
            if(this.isDead) {
                throw new Error(`${this.name} is dead`);
            }
            if(target.isDead) {
                throw new Error(`${target.name} is dead`);
            }
        };
        if ( this.mana < ability.manaCost) {
            throw new Error(`${this.name} has not enough mana`);
        }

        this.mana -= ability.manaCost; 

        if(target.health <= 0) {
            console.log(`${target.name} is dead`);
            target.isDead = true;
        }

        this.updateCooldowns(ability);

        
    }

    updateCooldowns(ability: Ability): void {
        const interval = setInterval(()=>{
            if(ability.reamingCooldown > 0) {
                ability.reamingCooldown--;
            } 
            if(ability.reamingCooldown <= 0) {
                clearInterval(interval);
            }
        }, 1000);
    }
}