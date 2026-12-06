-- Lab 6 - Checkout and Orders

-- customer_id must be UUID to match Supabase Auth user ids
ALTER TABLE "order" DROP CONSTRAINT IF EXISTS order_customer_id_fkey;
ALTER TABLE "order" ALTER COLUMN customer_id TYPE UUID USING NULL;
ALTER TABLE "order" ADD FOREIGN KEY (customer_id) REFERENCES auth.users(id);

-- Let logged-in users use the tables
GRANT SELECT, INSERT ON "order", order_item TO authenticated;
GRANT USAGE ON SEQUENCE order_order_id_seq, order_item_order_item_id_seq TO authenticated;

-- RLS policies
ALTER TABLE "order" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Customers can insert their own orders" ON "order"
  FOR INSERT WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Customers can view their own orders" ON "order"
  FOR SELECT USING (auth.uid() = customer_id);

ALTER TABLE order_item ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Customers can insert their own order items" ON order_item
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM "order" WHERE order_id = order_item.order_id AND customer_id = auth.uid())
  );

CREATE POLICY "Customers can view their own order items" ON order_item
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM "order" WHERE order_id = order_item.order_id AND customer_id = auth.uid())
  );

-- Update order status (admin / demo)
UPDATE public."order"
SET status = 'Shipped'
WHERE order_id = 3;
