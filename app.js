const nestedArray = [
    "level1",
    42,
    true,
    [
        "level1",
        false,
        99,
        [
            "level3",
            123,
            true,
            [
                "level4",
                "deep",
                false,
                777,
                [
                    "level5",
                    1001,
                    true,
                    "end"
                ]
            ]
        ]
    ]
]

console.log(nestedArray[3][3][3][1])
console.log(nestedArray[3][3][3][4][3])


var twoDarray=[[],[],[]]