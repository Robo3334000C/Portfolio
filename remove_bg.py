from rembg import remove
from PIL import Image
import sys

def remove_background(input_path, output_path):
    try:
        print(f"Loading {input_path}...")
        input_image = Image.open(input_path)
        print("Removing background... this may take a moment.")
        output_image = remove(input_image)
        output_image.save(output_path)
        print(f"Successfully saved transparent image to {output_path}")
    except Exception as e:
        print(f"Error processing image: {e}")

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("Usage: python remove_bg.py <input_image.ext> <output_image.png>")
        print("Example: python remove_bg.py input.jpg output.png")
        print("Make sure to install dependencies first: pip install rembg pillow")
        sys.exit(1)
    
    in_file = sys.argv[1]
    out_file = sys.argv[2]
    remove_background(in_file, out_file)
