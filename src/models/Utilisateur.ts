import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUtilisateur extends Document {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  role: 'utilisateur' | 'bibliothecaire' | 'admin';
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UtilisateurSchema = new Schema<IUtilisateur>(
  {
    nom: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    prenom: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false
    },
    role: {
      type: String,
      enum: ['utilisateur', 'bibliothecaire', 'admin'],
      default: 'utilisateur'
    }
  },
  {
    timestamps: true
  }
);

UtilisateurSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UtilisateurSchema.methods.comparePassword = async function (
  candidatePassword: string
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};

UtilisateurSchema.index({ email: 1 });

export default mongoose.model<IUtilisateur>(
  'Utilisateur',
  UtilisateurSchema
);