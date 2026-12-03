-- AlterTable
ALTER TABLE "products" ADD COLUMN     "rentable" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "rental_status" VARCHAR(20);

-- CreateIndex
CREATE INDEX "products_rentable_idx" ON "products"("rentable");
