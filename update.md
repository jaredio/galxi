| **Group Type Breakdown** | **Network Composition** | More cloud-native tone |
| **Node Inventory** | **Resource Inventory** | Matches Azure “Inventory” or “Assets” |
| **Group & Node Hierarchy** | **Topology View** | Cleaner, industry-standard phrasing |
| **Contextual Analysis** | **Selected Resource Context** | Feels more analytic, descriptive |

---

## 🎨 4. Visual & Aesthetic Improvements

### 🌗 Dark UI Enhancements
- Add soft **card layering** with slight translucency  
  ```css
  background: rgba(15, 17, 20, 0.75);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(70, 255, 170, 0.06);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
  border-radius: 12px;
  transition: all 0.2s ease-in-out;

  Remove all harsh glows — replace with subtle edge lighting (border-green-400/20 on hover)

Keep color accents exclusively Galxi Green (#33ff99) and Slate Gray for depth contrast.

📏 Spacing & Grid

Use a 16px grid system for spacing consistency.

Increase top section height slightly — give the Overview section “hero weight.”

Add faint dividers between rows of metrics.

✨ Typography

Headers: text-lg font-semibold text-gray-100

Subheaders: uppercase text-xs tracking-wide text-gray-400

Metrics: text-3xl font-bold text-green-400

Context/Labels: text-sm text-gray-500
