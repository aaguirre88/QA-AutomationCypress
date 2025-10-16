import { fakerES as faker} from '@faker-js/faker';;

class DataGenerator {
    constructor() {
        this.faker = faker;
    }

getRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

export default new DataGenerator();