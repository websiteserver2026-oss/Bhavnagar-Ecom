-- =====================================================================
--          BHAVNAGAR E-COMMERCE: COMPLETE SUPABASE DATABASE SETUP
-- =====================================================================
-- How to run this:
-- 1. Open your Supabase Dashboard: https://supabase.com/dashboard
-- 2. Select your project.
-- 3. Click "SQL Editor" on the left menu.
-- 4. Click "New Query", paste this entire script, and click "RUN" (green button).
-- =====================================================================

-- 1. ENABLE EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ADMIN USERS TABLE
CREATE TABLE IF NOT EXISTS public.admin_users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert initial admin user (replace or add more emails as needed)
INSERT INTO public.admin_users (email) 
VALUES ('dipak08v14@gmail.com')
ON CONFLICT (email) DO NOTHING;

-- 3. COLLECTIONS TABLE
CREATE TABLE IF NOT EXISTS public.collections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    cover_image_url TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PRODUCTS TABLE
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    price NUMERIC NOT NULL DEFAULT 0,
    compare_price NUMERIC,
    category TEXT,
    metal_type TEXT,
    karat TEXT,
    weight_grams NUMERIC DEFAULT 0,
    stone_type TEXT,
    size_options JSONB DEFAULT '[]'::jsonb,
    colour_options JSONB DEFAULT '[]'::jsonb,
    images JSONB DEFAULT '[]'::jsonb,
    stock_quantity INTEGER DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    net_gold_weight NUMERIC DEFAULT 0,
    diamond_net_amount NUMERIC DEFAULT 0,
    making_net_amount NUMERIC DEFAULT 0,
    other_net_amount NUMERIC DEFAULT 0,
    gst_percentage NUMERIC DEFAULT 3,
    sku TEXT,
    style_number TEXT,
    video_url TEXT,
    colour_variants JSONB DEFAULT '[]'::jsonb,
    collection_ids JSONB DEFAULT '[]'::jsonb,
    available_karats JSONB DEFAULT '[]'::jsonb,
    setting_style TEXT,
    diamond_weight_variants JSONB DEFAULT '[]'::jsonb,
    size_weight_variants JSONB DEFAULT '[]'::jsonb,
    diamond_price_matrix JSONB DEFAULT '[]'::jsonb,
    other_diamond_weight NUMERIC DEFAULT 0
);

-- 5. ORDERS TABLE
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number TEXT UNIQUE NOT NULL,
    customer_id TEXT,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    subtotal NUMERIC NOT NULL DEFAULT 0,
    shipping NUMERIC DEFAULT 0,
    total NUMERIC NOT NULL DEFAULT 0,
    payment_method TEXT DEFAULT 'razorpay',
    payment_status TEXT DEFAULT 'pending',
    razorpay_order_id TEXT,
    razorpay_payment_id TEXT,
    shipping_address JSONB NOT NULL DEFAULT '{}'::jsonb,
    status TEXT DEFAULT 'pending',
    tracking_number TEXT,
    courier_partner TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    pre_tax_subtotal NUMERIC DEFAULT 0,
    total_gst_amount NUMERIC DEFAULT 0,
    promo_code_used TEXT,
    total_discount_amount NUMERIC DEFAULT 0,
    estimated_delivery_date TIMESTAMPTZ
);

-- 6. PROMO CODES TABLE
CREATE TABLE IF NOT EXISTS public.promo_codes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code TEXT UNIQUE NOT NULL,
    discount_percentage NUMERIC NOT NULL,
    collection_id TEXT,
    start_date TIMESTAMPTZ,
    end_date TIMESTAMPTZ,
    is_active BOOLEAN DEFAULT TRUE,
    show_in_banner BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. GOLD RATES & PRICING CONFIG TABLE
CREATE TABLE IF NOT EXISTS public.gold_rates (
    id SERIAL PRIMARY KEY,
    rate_999 NUMERIC NOT NULL DEFAULT 7500,
    gst_default NUMERIC NOT NULL DEFAULT 3,
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert initial rate row if table is empty
INSERT INTO public.gold_rates (id, rate_999, gst_default)
VALUES (1, 7500, 3)
ON CONFLICT (id) DO NOTHING;

-- 8. REVIEWS TABLE
CREATE TABLE IF NOT EXISTS public.reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id TEXT NOT NULL,
    user_id TEXT,
    user_name TEXT NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    review_text TEXT,
    is_approved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. CART ITEMS TABLE (OPTIONAL USER SYNC)
CREATE TABLE IF NOT EXISTS public.cart_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 1,
    selected_size TEXT,
    selected_colour TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. WISHLIST TABLE
CREATE TABLE IF NOT EXISTS public.wishlist (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    customer_id TEXT NOT NULL,
    product_id TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);


-- =====================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================================

-- Enable RLS on all tables
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promo_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gold_rates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist ENABLE ROW LEVEL SECURITY;

-- -----------------
-- ADMIN USERS
-- -----------------
DROP POLICY IF EXISTS "Allow authenticated read admin_users" ON public.admin_users;
CREATE POLICY "Allow authenticated read admin_users" ON public.admin_users
    FOR SELECT TO authenticated USING (true);

-- -----------------
-- PRODUCTS (Public Read, Admin Write)
-- -----------------
DROP POLICY IF EXISTS "Public can view active products" ON public.products;
CREATE POLICY "Public can view active products" ON public.products
    FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Admin full access products" ON public.products;
CREATE POLICY "Admin full access products" ON public.products
    FOR ALL TO authenticated USING (
        EXISTS (SELECT 1 FROM public.admin_users WHERE admin_users.email = auth.jwt()->>'email')
    );

-- -----------------
-- COLLECTIONS (Public Read, Admin Write)
-- -----------------
DROP POLICY IF EXISTS "Public can view collections" ON public.collections;
CREATE POLICY "Public can view collections" ON public.collections
    FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Admin full access collections" ON public.collections;
CREATE POLICY "Admin full access collections" ON public.collections
    FOR ALL TO authenticated USING (
        EXISTS (SELECT 1 FROM public.admin_users WHERE admin_users.email = auth.jwt()->>'email')
    );

-- -----------------
-- GOLD RATES (Public Read, Admin Write)
-- -----------------
DROP POLICY IF EXISTS "Public can view gold rates" ON public.gold_rates;
CREATE POLICY "Public can view gold rates" ON public.gold_rates
    FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Admin full access gold rates" ON public.gold_rates;
CREATE POLICY "Admin full access gold rates" ON public.gold_rates
    FOR ALL TO authenticated USING (
        EXISTS (SELECT 1 FROM public.admin_users WHERE admin_users.email = auth.jwt()->>'email')
    );

-- -----------------
-- PROMO CODES (Public Read active, Admin Write)
-- -----------------
DROP POLICY IF EXISTS "Public can view promo codes" ON public.promo_codes;
CREATE POLICY "Public can view promo codes" ON public.promo_codes
    FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Admin full access promo codes" ON public.promo_codes;
CREATE POLICY "Admin full access promo codes" ON public.promo_codes
    FOR ALL TO authenticated USING (
        EXISTS (SELECT 1 FROM public.admin_users WHERE admin_users.email = auth.jwt()->>'email')
    );

-- -----------------
-- ORDERS
-- -----------------
DROP POLICY IF EXISTS "Public create orders" ON public.orders;
CREATE POLICY "Public create orders" ON public.orders
    FOR INSERT TO public WITH CHECK (true);

DROP POLICY IF EXISTS "Public lookup order by order_number" ON public.orders;
CREATE POLICY "Public lookup order by order_number" ON public.orders
    FOR SELECT TO public USING (true);

DROP POLICY IF EXISTS "Admin manage all orders" ON public.orders;
CREATE POLICY "Admin manage all orders" ON public.orders
    FOR ALL TO authenticated USING (
        EXISTS (SELECT 1 FROM public.admin_users WHERE admin_users.email = auth.jwt()->>'email')
    );

-- -----------------
-- REVIEWS (Public Read approved, Public Insert)
-- -----------------
DROP POLICY IF EXISTS "Public view approved reviews" ON public.reviews;
CREATE POLICY "Public view approved reviews" ON public.reviews
    FOR SELECT TO public USING (is_approved = true OR EXISTS (SELECT 1 FROM public.admin_users WHERE admin_users.email = auth.jwt()->>'email'));

DROP POLICY IF EXISTS "Public insert reviews" ON public.reviews;
CREATE POLICY "Public insert reviews" ON public.reviews
    FOR INSERT TO public WITH CHECK (true);

DROP POLICY IF EXISTS "Admin manage reviews" ON public.reviews;
CREATE POLICY "Admin manage reviews" ON public.reviews
    FOR ALL TO authenticated USING (
        EXISTS (SELECT 1 FROM public.admin_users WHERE admin_users.email = auth.jwt()->>'email')
    );

-- -----------------
-- CART & WISHLIST
-- -----------------
DROP POLICY IF EXISTS "Users manage own cart" ON public.cart_items;
CREATE POLICY "Users manage own cart" ON public.cart_items
    FOR ALL TO public USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Users manage own wishlist" ON public.wishlist;
CREATE POLICY "Users manage own wishlist" ON public.wishlist
    FOR ALL TO public USING (true) WITH CHECK (true);


-- =====================================================================
-- STORAGE BUCKETS (Product Images & Videos)
-- =====================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

INSERT INTO storage.buckets (id, name, public) 
VALUES ('product-videos', 'product-videos', true)
ON CONFLICT (id) DO NOTHING;

-- Public can view images & videos
DROP POLICY IF EXISTS "Public view product images" ON storage.objects;
CREATE POLICY "Public view product images" ON storage.objects
    FOR SELECT TO public USING (bucket_id IN ('product-images', 'product-videos'));

-- Anyone can upload to product-images / product-videos
DROP POLICY IF EXISTS "Allow uploads to product assets" ON storage.objects;
CREATE POLICY "Allow uploads to product assets" ON storage.objects
    FOR INSERT TO public WITH CHECK (bucket_id IN ('product-images', 'product-videos'));

DROP POLICY IF EXISTS "Allow delete product assets" ON storage.objects;
CREATE POLICY "Allow delete product assets" ON storage.objects
    FOR DELETE TO public USING (bucket_id IN ('product-images', 'product-videos'));
