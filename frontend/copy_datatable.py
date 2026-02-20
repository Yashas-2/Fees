
import os

source_path = r"e:\Fee\Interactivelearning - Copy\InteractiveLearing\client\components\ui\DataTable.tsx"
dest_path = r"e:\Fee\frontend\src\components\ui\DataTable.tsx"

try:
    with open(source_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Fix the import
    # import { Input } from "../../pages/ui/input"; -> import { Input } from "./input";
    new_content = content.replace('import { Input } from "../../pages/ui/input";', 'import { Input } from "./input";')
    
    # Also check if there are other imports that might be wrong
    # The source file has: import { Input } from "../../pages/ui/input";
    # I'm replacing it with: import { Input } from "./input";
    
    with open(dest_path, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print("Successfully copied and updated DataTable.tsx")

except Exception as e:
    print(f"Error: {e}")
