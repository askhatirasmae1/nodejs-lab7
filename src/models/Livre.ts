import mongoose, { Document, Schema } from 'mongoose';

export interface ILivre extends Document {
  titre: string;
  auteur: mongoose.Types.ObjectId;
  isbn: string;
  anneePublication: number;
  genre: string[];
  resume?: string;
  disponible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const LivreSchema: Schema = new Schema(
  {
    titre: {
      type: String,
      required: [true, 'Le titre est requis'],
      trim: true,
      maxlength: [100, 'Le titre ne peut pas dépasser 100 caractères']
    },
    auteur: {
      type: Schema.Types.ObjectId,
      ref: 'Auteur',
      required: [true, "L'auteur est requis"]
    },
    isbn: {
      type: String,
      required: [true, "L'ISBN est requis"],
      unique: true,
      trim: true
    },
    anneePublication: {
      type: Number,
      required: [true, "L'année de publication est requise"]
    },
    genre: {
      type: [String],
      required: [true, 'Au moins un genre est requis']
    },
    resume: {
      type: String,
      trim: true
    },
    disponible: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

LivreSchema.index({ titre: 1 });
LivreSchema.index({ isbn: 1 });
LivreSchema.index({ auteur: 1 });

export default mongoose.model<ILivre>('Livre', LivreSchema);