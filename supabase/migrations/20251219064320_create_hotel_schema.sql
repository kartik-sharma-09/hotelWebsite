/*
  # Create Hotel Database Schema

  1. New Tables
    - `rooms`
      - `id` (uuid, primary key)
      - `name` (text) - Room type name (e.g., "Executive Suite")
      - `description` (text) - Detailed room description
      - `price` (numeric) - Price per night
      - `capacity` (integer) - Maximum occupancy
      - `size` (text) - Room size (e.g., "450 sq ft")
      - `image_url` (text) - Room image URL
      - `amenities` (text[]) - Array of room-specific amenities
      - `featured` (boolean) - Whether to feature on home page
      - `created_at` (timestamptz)
    
    - `amenities`
      - `id` (uuid, primary key)
      - `name` (text) - Amenity name
      - `description` (text) - Amenity description
      - `icon` (text) - Icon identifier
      - `category` (text) - Amenity category
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for public read access (since this is a public hotel website)
*/

CREATE TABLE IF NOT EXISTS rooms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric NOT NULL,
  capacity integer NOT NULL DEFAULT 2,
  size text NOT NULL,
  image_url text NOT NULL,
  amenities text[] DEFAULT '{}',
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS amenities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  category text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to rooms"
  ON rooms FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public read access to amenities"
  ON amenities FOR SELECT
  TO anon
  USING (true);