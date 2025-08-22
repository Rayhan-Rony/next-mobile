import dbConnect, { collectionNamesObj } from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export const POST = async (req) => {
  const body = await req.json();
  console.log(body);
  const productsCollection = dbConnect(collectionNamesObj.productsCollection);
  const res = await productsCollection.insertOne(body);
  return NextResponse.json(res);
};
