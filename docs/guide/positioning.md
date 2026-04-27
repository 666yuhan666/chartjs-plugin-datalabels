# Positioning

## Anchoring

An anchor point is defined by an orientation vector and a position on the data element. The orientation depends on the scale type (vertical, horizontal or radial). The position is calculated based on the `anchor` option and the orientation vector.

Supported values for `anchor`:
- `'center'` (default): element center
- `'start'`: lowest element boundary
- `'end'`: highest element boundary

![chartjs-plugin-datalabels](../assets/anchor.png)

## Clamping

The `clamp` option, when `true`, enforces the entire label (including its padding, border, and considering rotation) to be positioned within the chart area boundaries.

![chartjs-plugin-datalabels](../assets/clamp.png)

::: tip
If the element is fully hidden (i.e. entirely outside the chart area), anchor points will **not** be adjusted and thus will also be outside the viewport.
:::

### Edge Margin

When `clamp: true`, the `edgeMargin` option controls the minimum distance (in pixels) between the label and the chart area boundaries. This ensures labels don't touch or get too close to the chart edges, significantly improving readability in small charts.

The `edgeMargin` can be specified as:
- A `number`: applies the same margin to all four sides
- An `object`: specifying individual margins for each side: `{top, right, bottom, left}`

**Example:**

```javascript
plugins: {
  datalabels: {
    clamp: true,
    edgeMargin: 6        // 6px margin on all sides
    // or
    edgeMargin: {
      top: 8,
      right: 6,
      bottom: 8,
      left: 6
    }
  }
}
```

::: note
`edgeMargin` only takes effect when `clamp: true`. The default value is `0` (no additional margin), which maintains backward compatibility.
:::

#### Relationship with Other Options

**`clamp`**: `edgeMargin` is dependent on `clamp: true`. When `clamp: false`, `edgeMargin` is completely ignored.

**`clip`**: The `clip` option masks parts of the label outside the chart area. If both `clip: true` and `clamp: true` are set:
- `clamp` first repositions the label within bounds
- With `clamp` and `edgeMargin`, labels should already be within bounds, so `clip` has no visible effect
- Use `clamp` + `edgeMargin` to prevent label clipping, rather than using `clip` alone

**`offset`**: The `offset` option adds distance between the label and its anchor point. `edgeMargin` is separate and ensures labels stay away from the chart area boundaries. Both can be used together.

**`align` and `anchor`**: These options control label positioning relative to the data element. `edgeMargin` only affects the final clamping to chart area boundaries, not the relative positioning to the element.

**`padding`**: The `padding` option adds space inside the label frame (between text and border). The clamp calculation already considers `padding` when determining the label's bounding box. `edgeMargin` is additional space outside the label frame, separating it from the chart area edges.

#### Edge Cases

- **`edgeMargin: null` or `edgeMargin: undefined`**: Treated as `0` (default)
- **Negative values**: Not recommended, as they can cause labels to be clamped outside the visible area or overlap with chart boundaries
- **Extremely large values**: May cause labels to be pushed into each other or become invisible, especially in very small charts

## Alignment and Offset

The `align` option defines the position of the label relative to the anchor point position and orientation. Its value can be expressed either by a number representing the clockwise angle (in degree) or by one of the following string presets:

- `'center'` (default): the label is centered on the anchor point
- `'start'`: the label is positioned before the anchor point, following the same direction
- `'end'`: the label is positioned after the anchor point, following the same direction
- `'right'`: the label is positioned to the right of the anchor point (0°)
- `'bottom'`: the label is positioned to the bottom of the anchor point (90°)
- `'left'`: the label is positioned to the left of the anchor point (180°)
- `'top'`: the label is positioned to the top of the anchor point (270°)

The `offset` represents the distance (in pixels) to pull the label *away* from the anchor point. This option is **not applicable** when `align` is `'center'`. Also note that if `align` is `'start'`, the label is moved in the opposite direction. The default value is `4`.

![chartjs-plugin-datalabels](../assets/align.png)

## Rotation

This option controls the clockwise rotation angle (in degrees) of the label, the rotation center point being the label center. The default value is `0` (no rotation).

## Visibility

The `display` option controls the visibility of labels and accepts the following values:

- `true` (default): the label is drawn
- `false`: the label is hidden
- `'auto'`: the label is hidden if it [overlap](#overlap) with another label

This option is [scriptable](options.md#scriptable-options), so it's possible to show/hide specific labels:

```javascript
display: function(context) {
  return context.dataIndex % 2; // display labels with an odd index
}
```

## Overlap

The `display: 'auto'` option can be used to prevent overlapping labels, based on the following rules when two labels overlap:

- if both labels are `display: true`, they will be drawn overlapping
- if both labels are `display: 'auto'`, the one with the highest data index will be hidden. If labels are at the same data index, the one with the highest dataset index will be hidden
- if one label is `display: true` and the other one is `display: 'auto'`, the one with `'auto'` will be hidden (whatever the data/dataset indices)

::: tip
Labels with `display: false` don't contribute to the overlap detection.
:::

## Clipping

When the `clip` option is `true`, the part of the label which is outside the chart area will be masked (see [CanvasRenderingContext2D.clip()](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/clip))
