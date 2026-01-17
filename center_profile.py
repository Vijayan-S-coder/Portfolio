import cv2
import os

def crop_centered_face(input_path, output_path):
    if not os.path.exists(input_path):
        print(f"Error: {input_path} not found.")
        return

    img = cv2.imread(input_path)
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    # Load Haar cascade
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    faces = face_cascade.detectMultiScale(gray, 1.1, 4)

    if len(faces) > 0:
        # Pick the largest face
        largest_face = max(faces, key=lambda f: f[2] * f[3])
        x, y, w, h = largest_face
        
        cx = x + w // 2
        cy = y + h // 2

        # Desired crop size - 2x face size
        crop_dim = int(max(w, h) * 2.0)
        
        # Calculate bounding box
        x1 = max(0, cx - crop_dim // 2)
        y1 = max(0, cy - crop_dim // 2)
        x2 = min(img.shape[1], cx + crop_dim // 2)
        y2 = min(img.shape[0], cy + crop_dim // 2)
        
        # Ensure it's square-ish by taking the intersection
        crop = img[y1:y2, x1:x2]
        
        cv2.imwrite(output_path, crop)
        print(f"Face found. Saved centered crop to {output_path}")
    else:
        print("No face detected using Haar Cascade. Creating center crop of image.")
        # Fallback: Center crop the image itself
        h, w = img.shape[:2]
        min_dim = min(h, w)
        x1 = (w - min_dim) // 2
        y1 = (h - min_dim) // 2
        crop = img[y1:y1+min_dim, x1:x1+min_dim]
        cv2.imwrite(output_path, crop)

if __name__ == "__main__":
    crop_centered_face('images/profile.png', 'images/profile_centered.png')
