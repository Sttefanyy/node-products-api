import { Request, Response } from 'express';
import { AppError } from '../utils/AppErros';
import {z} from "zod"

class ProductsController {
 

 index(request: Request, response: Response){
      const { page, limit } = request.query;
      response.send(`Page: ${page}, Limit: ${limit}`);
 }

 create(request: Request, response: Response){ 
    const bodySchema = z.object({
      name: z
         .string( {required_error: "Nome é obrigatório"})
         .trim()
         .min(3, "O nome deve ter no mínimo 3 caracteres"),
      price: z
         .number({ required_error: "Preço é obrigatório"})
         .positive("O preço deve ser um número positivo")
    })

    const {name, price} = bodySchema.parse(request.body);

    response.status(201).json({name, price, user_id: request.user_id});
 }



}


export { ProductsController };