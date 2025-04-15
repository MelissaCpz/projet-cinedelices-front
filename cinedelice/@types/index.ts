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
    image : string
    description : string
    author_id : number
    category_id : number
    media_id : number
    active : boolean
    User?: User
}

export type category_recipe = {
    id: number
    name : string 
}

export type step = {
    id : number
    description : string
    recipe_id : number
}

export type media = {
    id : number
    name : string
    description : string
    image : string
   
}

export type ingredient = {
    id : number
    name : string
}

export type composition = {
    id : number
    recipe_id : number
    ingredient_id : number
    quantity : number
    unit : string
<<<<<<< HEAD
}
=======
}

>>>>>>> ee645f5c426e90515ad123fa1dca2680190fd955
