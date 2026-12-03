-- AlterTable
ALTER TABLE "products" ADD COLUMN     "published" BOOLEAN NOT NULL DEFAULT true;

-- CreateIndex
CREATE INDEX "products_published_idx" ON "products"("published");
