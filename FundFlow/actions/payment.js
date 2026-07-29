"use server";

import mongoose from "mongoose";
import Payment from "@/models/Payment";
import connector from "@/mongo";

export default async function Paymenter(data) {
  await connector();
  await Payment.create(data);
}
