-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "users" (
    "id" BIGSERIAL NOT NULL,
    "username" VARCHAR(50) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "last_login_at" TIMESTAMPTZ(3),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "products" (
    "id" BIGSERIAL NOT NULL,
    "category" VARCHAR(50) NOT NULL,
    "name_vi" VARCHAR(100) NOT NULL,
    "name_en" VARCHAR(100),
    "slug_vi" VARCHAR(120) NOT NULL,
    "slug_en" VARCHAR(120),
    "description_vi" TEXT,
    "description_en" TEXT,
    "specifications_vi" TEXT,
    "specifications_en" TEXT,
    "faqs_vi" JSONB NOT NULL DEFAULT '[]',
    "faqs_en" JSONB NOT NULL DEFAULT '[]',
    "images" JSONB NOT NULL DEFAULT '[]',
    "videos" JSONB NOT NULL DEFAULT '[]',
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "articles" (
    "id" BIGSERIAL NOT NULL,
    "category" VARCHAR(20) NOT NULL,
    "title_vi" VARCHAR(200) NOT NULL,
    "title_en" VARCHAR(200),
    "slug_vi" VARCHAR(220) NOT NULL,
    "slug_en" VARCHAR(220),
    "excerpt_vi" VARCHAR(300),
    "excerpt_en" VARCHAR(300),
    "content_vi" TEXT NOT NULL,
    "content_en" TEXT,
    "faqs_vi" JSONB NOT NULL DEFAULT '[]',
    "faqs_en" JSONB NOT NULL DEFAULT '[]',
    "images" JSONB NOT NULL DEFAULT '[]',
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "articles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "customer_requests" (
    "id" BIGSERIAL NOT NULL,
    "product_id" BIGINT,
    "type" VARCHAR(10) NOT NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'NEW',
    "customer_name" VARCHAR(100) NOT NULL,
    "phone" VARCHAR(20) NOT NULL,
    "email" VARCHAR(255),
    "company_name" VARCHAR(200),
    "message" TEXT,
    "requested_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "handled_at" TIMESTAMPTZ(3),
    "updated_at" TIMESTAMPTZ(3) NOT NULL,

    CONSTRAINT "customer_requests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" BIGSERIAL NOT NULL,
    "actor_type" VARCHAR(20) NOT NULL,
    "user_id" BIGINT,
    "entity_type" VARCHAR(30) NOT NULL,
    "entity_id" BIGINT,
    "action" VARCHAR(30) NOT NULL,
    "locale" VARCHAR(10),
    "changes" JSONB,
    "metadata" JSONB,
    "ip_address" VARCHAR(45),
    "user_agent" VARCHAR(500),
    "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "audit_logs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "users_username_idx" ON "users"("username");

-- CreateIndex
CREATE INDEX "products_slug_vi_idx" ON "products"("slug_vi");

-- CreateIndex
CREATE INDEX "products_slug_en_idx" ON "products"("slug_en");

-- CreateIndex
CREATE INDEX "products_category_idx" ON "products"("category");

-- CreateIndex
CREATE INDEX "articles_slug_vi_idx" ON "articles"("slug_vi");

-- CreateIndex
CREATE INDEX "articles_slug_en_idx" ON "articles"("slug_en");

-- CreateIndex
CREATE INDEX "customer_requests_status_idx" ON "customer_requests"("status");

-- CreateIndex
CREATE INDEX "audit_logs_entity_id_idx" ON "audit_logs"("entity_id");

-- CreateIndex
CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs" USING BRIN ("created_at");

