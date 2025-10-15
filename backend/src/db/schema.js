import {pgTable,serial,text,timestamp,integer} from "drizzle-orm/pg-core";

export const favoritesTable = pgTable("favorites", {
  id: serial("id").primaryKey(),// primary key
  userId: text("user_id").notNull(), // foreign key to users table
  recipeId: integer("recipe_id").notNull(), // foreign key to recipes table
  title:text("title").notNull(), // title of the recipe
  image:text("image"),
  cookTime:text("cook_time"),
  servings:text("servings"),
  createdAt:timestamp("created_at").defaultNow(), // timestamp of when the favorite was created
});