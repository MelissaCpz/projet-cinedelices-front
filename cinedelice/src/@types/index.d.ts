export type User = {
    id : number
    username : string
    email : string
    password : string
    verfication_code: string
    role : string
}

export type Recipe = {
    id: number
    name : string
    coverImg: string
    description : string
    mediaId : number
    actif: boolean 

    createdAt: string
    updatedAt: string

    authorId : number
    categoryId : number
    User?: User
    RecipeCompositions: Composition[]
    Media: Media
    Category: Category
}

export type Step = {
    id : number
    description : string
    recipe_id : number
}

export type Media = {
    id : number
    title : string
    anecdote: string
    Recipes?: Recipe[]
    image: string
}

export type Ingredient = {
    id : number
    name : string
}

export type Composition = {
    id : number
    recipe_id : number
    ingredient_id : number
    quantity : number
    unit : string
}

export type Category = {
    id: number
    name: string
}


