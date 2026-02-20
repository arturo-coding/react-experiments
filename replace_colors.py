import os
import re

directories = ['src/domains', 'src/app', 'src/shared']

replacements = {
    r'backgroundColor:\s*["\']white["\']': r'backgroundColor: "var(--card-bg)"',
    r'backgroundColor:\s*["\']#fff["\']': r'backgroundColor: "var(--card-bg)"',
    r'backgroundColor:\s*["\']#ffffff["\']': r'backgroundColor: "var(--card-bg)"',
    r'backgroundColor:\s*["\']#f9fafb["\']': r'backgroundColor: "var(--bg-color)"',
    r'backgroundColor:\s*["\']#f3f4f6["\']': r'backgroundColor: "var(--card-bg)"',
    r'backgroundColor:\s*["\']#fffbeb["\']': r'backgroundColor: "var(--card-bg)"',
    r'backgroundColor:\s*["\']#ecfdf5["\']': r'backgroundColor: "var(--card-bg)"',
    r'backgroundColor:\s*["\']#fef2f2["\']': r'backgroundColor: "var(--card-bg)"',
    r'backgroundColor:\s*["\']#10b981["\']': r'backgroundColor: "var(--primary-color)"',
    r'background:\s*["\']white["\']': r'background: "var(--card-bg)"',
    r'background:\s*["\']#fff["\']': r'background: "var(--card-bg)"',
    r'background:\s*["\']#f9fafb["\']': r'background: "var(--bg-color)"',
    r'background:\s*["\']#f3f4f6["\']': r'background: "var(--card-bg)"',
    r'color:\s*["\']#333["\']': r'color: "var(--text-color)"',
    r'color:\s*["\']#111827["\']': r'color: "var(--text-color)"',
    r'color:\s*["\']#4b5563["\']': r'color: "#94a3b8"',
    r'color:\s*["\']#6b7280["\']': r'color: "#94a3b8"',
    r'color:\s*["\']#1f2937["\']': r'color: "var(--text-color)"',
    r'color:\s*["\']#065f46["\']': r'color: "var(--primary-color)"',
    r'color:\s*["\']#7f1d1d["\']': r'color: "var(--primary-color)"',
    r'border:\s*["\']1px solid #e5e7eb["\']': r'border: "1px solid var(--border-color)"',
    r'border:\s*["\']1px solid #10b981["\']': r'border: "1px solid var(--primary-color)"',
    r'border:\s*["\']1px solid #ef4444["\']': r'border: "1px solid var(--border-color)"',
    r'border:\s*["\']1px solid #fde68a["\']': r'border: "1px solid var(--border-color)"',
    r'borderColor:\s*["\']#e5e7eb["\']': r'borderColor: "var(--border-color)"',
    r'boxShadow:\s*["\'][^"]+["\']': r'boxShadow: "none"',
}

for d in directories:
    if not os.path.exists(d):
        continue
    for root, dirs, files in os.walk(d):
        for file in files:
            if file.endswith('.tsx') or file.endswith('.ts'):
                path = os.path.join(root, file)
                with open(path, 'r', encoding='utf-8') as f:
                    content = f.read()

                new_content = content
                for pattern, replacement in replacements.items():
                    new_content = re.sub(pattern, replacement, new_content)

                if new_content != content:
                    with open(path, 'w', encoding='utf-8') as f:
                        f.write(new_content)
                    print(f"Updated {path}")
