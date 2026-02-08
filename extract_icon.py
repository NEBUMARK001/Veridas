from rembg import remove
from PIL import Image
import os

input_path = r"c:\Users\Krish\Desktop\Veridas\frontend\public\logo-source.jpg"
output_path = r"c:\Users\Krish\Desktop\Veridas\frontend\public\logo-icon.png"

# Check if input exists
if not os.path.exists(input_path):
    print(f"Error: Input file not found at {input_path}")
    exit(1)

print(f"Processing {input_path}...")

try:
    with Image.open(input_path) as img:
        # Get dimensions
        width, height = img.size
        # Crop the left square (assuming icon is on left)
        # Taking roughly square aspect from left
        crop_width = min(height, width // 3) # Estimate icon is roughly 1/3 width or square height
        # Let's be generous, take left 35%
        crop_area = (0, 0, int(width * 0.35), height)
        
        cropped_img = img.crop(crop_area)
        
        # Save temp to check crop if needed, but passing directly to rembg
        # Convert to bytes
        from io import BytesIO
        buf = BytesIO()
        cropped_img.save(buf, format='PNG')
        input_data = buf.getvalue()
        
        # Remove background
        output_data = remove(input_data)

    with open(output_path, 'wb') as o:
        o.write(output_data)
        
    print(f"Icon extracted and background removed. Saved to {output_path}")

except Exception as e:
    print(f"Error processing image: {e}")
    exit(1)
