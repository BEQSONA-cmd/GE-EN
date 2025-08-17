
const geArray: Record<string, string> = {
    ა: "a",
    ბ: "b",
    გ: "g",
    დ: "d",
    ე: "e",
    ვ: "v",
    ზ: "z",
    თ: "t",
    ი: "i",
    კ: "k",
    ლ: "l",
    მ: "m",
    ნ: "n",
    ო: "o",
    პ: "p",
    ჟ: "zh",
    რ: "r",
    ს: "s",
    ტ: "t",
    უ: "u",
    ფ: "p",
    ქ: "q",
    ღ: "gh",
    ყ: "k",
    შ: "sh",
    ჩ: "ch",
    ც: "ts",
    ძ: "dz",
    წ: "ts",
    ჭ: "ch",
    ხ: "kh",
    ჯ: "j",
    ჰ: "h",
};

export function translate(text: string): string {
    let result = "";

    for (let i = 0; i < text.length; i++) {
        const char = text[i];

        if (geArray[char]) {
            result += geArray[char];
        } else {
            result += char;
        }
    }

    return result;
}
