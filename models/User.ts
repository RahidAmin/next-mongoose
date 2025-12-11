
import mongoose, { Schema } from "mongoose";

export interface IUser extends Document {
    name: string,
    email: string,
}

const UserSchema: Schema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true }
})

const User = mongoose.models.User || mongoose.model<IUser>("Test-User", UserSchema);

export default User;