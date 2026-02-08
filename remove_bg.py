from rembg import remove
from PIL import Image
import os

input_path = r"c:\Users\Krish\Desktop\Veridas\frontend\public\logo.jpg"
output_path = r"c:\Users\Krish\Desktop\Veridas\frontend\public\logo.png"

# Check if input exists
if not os.path.exists(input_path):
    print(f"Error: Input file not found at {input_path}")
    exit(1)

print(f"Processing {input_path}...")

try:
    with open(input_path, 'rb') as i:
        input_data = i.read()
        output_data = remove(input_data)

    with open(output_path, 'wb') as o:
        o.write(output_data)
        
    print(f"Background removed. Saved to {output_path}")

except Exception as e:
    print(f"Error removing background: {e}")
    exit(1)
