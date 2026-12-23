import * as bracketsService from '@/modules/brackets/service';


export async function getBracketsController() {
  return await bracketsService.getBracketsService();
}

export async function DeleteBracketsController() {
  return await bracketsService.DeleteBracketsService();
}

export async function CreateBracketsController() {
    return await bracketsService.CreateBracketsService();
}