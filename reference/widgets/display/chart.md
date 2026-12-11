---
description: >-
  Multi-series chart over object rows — lines, bars, areas, bands, candlesticks, waterfalls and box plots; multiple panes, twin value axes, constant lines; Pareto, histogram and box plot from raw rows; clickable points; pan and zoom with a linkable visible range
---

# Chart

<figure><img src="../../../.gitbook/assets/widget-chart-line.png" alt="Spline chart of two oven temperatures over a shift, with a dashed limit line at 180 °C" width="948"><figcaption></figcaption></figure>

<figure><img src="../../../.gitbook/assets/widget-chart-bar.png" alt="Bar chart comparing the output of three lines per weekday" width="948"><figcaption></figcaption></figure>

A chart draws rows of data as lines, areas, bars, points or bubbles: over time, or across categories such as lines, shifts or products. One chart holds several series, stacked panes and more than one value axis. Constant lines mark targets and limits on a value axis and points such as a shift change on the argument axis, and they can come from your logic, so a limit changes with the product. A line your logic sends goes onto the argument axis when it says `"axis": "argument"`, otherwise onto a value axis. An axis label takes a named format or a pattern of your own: `HH:mm` shows a 24-hour time in every language. Users hover for exact values, and zoom and pan through long time ranges; aggregation keeps a dense series readable.

**Zooming into a stretch.** By default a zoom acts on both axes. With **Zoom along** on **Horizontal** (**Vertical** in a rotated plot) it stretches the arguments alone, the time for example, and with **Adjust on zoom** each value axis fits the points in view, so the section of a fast curve fills the height. **Zoom by dragging a window** lets a user draw the window to zoom into with the mouse; Shift and a drag then pans. On a touch screen pinch zooms and a drag pans, as before. Once zoomed or panned, a button above the chart brings the start view back.

**The window it shows** is a value. `onVisibleRangeChange` writes it after a zoom or pan, so your logic can read finer data for it, and `visibleRange` sets it. To make several charts move together, link the first one's `onVisibleRangeChange` to a hot input of an [echo](../../functions/utilities/data-processing.md#echo) executor and its output to the `visibleRange` of the others. A [timeline](timeline.md) joins in the same way.

**A click on a point** goes to your logic with its argument, value and series (`onPointClick`), for example to list the orders of that day. A line or an area shows points to click only with **Data points** set to a shape.

**Statistics.** Deliver the raw rows and let **Prepare rows** do the counting: a *Pareto* sorts the rows and draws the running share, a *histogram* counts values per range, a *box plot* sums up the spread per category.

**More series types.** *Candlestick* and *OHLC bars* show open, high, low and close; a *waterfall* adds steps up to a total, such as from planned to actual output.

**Good for:** sensor trends against limits, output and OEE comparisons, reject Paretos and process spread, energy and consumption over time.

<!-- generated -->
<!-- Source: heisenware-cloud/packages/widgets/chart. Regenerate with scripts/reference/widgets.mjs; edit outside this block only. -->

## Properties

The widget's General tab lists these properties under Receives and Emits. Drop an executor's output, input or trigger onto a row to link it. An example also fills an unlinked widget as demo data in the App Builder.

Every widget also receives **`visible`**, which [shows or hides it](../../../concepts/widgets-and-links.md#show-and-hide-by-a-value).

{% tabs %}
{% tab title="Receives" %}
**`data`** (from an output, `Array<object>`): The data source for charts. Use an array of objects. Each object must be of identical structure/schema, but may contain multiple properties allowing to plot multiple series in one chart. The chart sorts, counts and sums them up itself where `preparation` says so (a Pareto, a histogram, a box plot), and adds up a waterfall's steps: deliver them raw.

<details>

<summary>Example</summary>

```json
[
  {
    "timestamp": "2026-08-12T10:00:00Z",
    "pressure": 2.4,
    "temperature": 61.3
  },
  {
    "timestamp": "2026-08-12T10:05:00Z",
    "pressure": 2.7,
    "temperature": 62.1
  },
  {
    "timestamp": "2026-08-12T10:10:00Z",
    "pressure": 2.5,
    "temperature": 61.8
  }
]
```

</details>

**`constantLines`** (from an output, `Array<object>`): Constant lines: marks at fixed values of a value axis (a maximum, a minimum, an average) and at fixed arguments of the argument axis (a point in time). Each item is one line, on the axis its `axis` names; added to the lines configured in the settings.

<details>

<summary>Example</summary>

```json
[
  {
    "value": 3.5,
    "label": "max pressure",
    "color": "#dc2828",
    "dashStyle": "dash",
    "labelHorizontalAlignment": "right"
  },
  {
    "axis": "argument",
    "value": "2026-08-12T10:05:00Z",
    "label": "shift change",
    "dashStyle": "dot"
  }
]
```

</details>

**`visibleRange`** (from an output, `object`): The window the argument axis shows: `{ start, end }` in the argument's own type, as `onVisibleRangeChange` writes it. The chart shows it as after a zoom to it: new rows leave it in place, and move it along where it ends at the last argument. It holds: the same window delivered again leaves the axis where the user has moved it since.

<details>

<summary>Example</summary>

```json
{
  "start": "2026-08-12T10:00:00Z",
  "end": "2026-08-12T10:10:00Z"
}
```

</details>

{% endtab %}

{% tab title="Emits" %}
**`onPointClick`** (into an input, `object`): Writes the clicked point as `{ argument, seriesName, value }`. A series that draws no markers (a line or an area without `pointSymbol`) has no points to click; a bar, a bubble and a scatter point always are. A bar of a histogram (`preparation`) writes its range: `argument` as the axis words it, `value` the count, and the range's edges as `start` and `end`. A point of more than one number writes them beside: a candlestick or OHLC bar its `open`, `high`, `low`, `close`, the close as `value`; a box plot - any of its parts - its `low`, `q1`, `median`, `q3`, `high`, the median as `value`; a waterfall's bar its step as `value` (a total its level) and the running total after it as `total`.

**`onVisibleRangeChange`** (into an input, `object`): Writes the window the argument axis shows as `{ start, end }` once a zoom or pan has settled, one write per gesture: when a drag or a pinch is released, when the mouse wheel rests, and the full window when the reset button is pressed. A window delivered on `visibleRange` is shown, never written.

{% endtab %}

{% endtabs %}

## Settings

Double-click the widget in the Page editor to open its settings, grouped in these tabs. Settings marked *set per screen* are pinned by nature: every screen keeps its own value.

<details>

<summary>General</summary>

* **Animate**: Eases the display to new data in one second; off draws every update at once, for fast live data.

</details>

<details>

<summary>Series</summary>

* **Argument field**: Field whose values run along the argument axis; a field of a nested record is its dot path (sensor.temp).
* **Series data**: Series drawn in the chart, each from one value field.
  * **Pane**: Pane the series is drawn in.
  * **Name**: Name shown in the legend.
  * **Value field**: Field that gives the series its values; a waterfall's are its steps, each added to the running total. A candlestick, OHLC bars and a box plot read their own fields.
  * **Type**: Drawing style of the series. Range types need two range fields, bubble a size field, candlestick and OHLC bars four (open, high, low, close), box plot five (low, Q1, median, Q3, high). Waterfall draws its value field as steps from the running total before each row to the one after it; a total field flags the totals. Choices: Line, Stacked line, Full stacked line, Spline, Stacked spline, Full stacked spline, Step line, Area, Stacked area, Full stacked area, Spline area, Stacked spline area, Full stacked spline area, Step area, Range area, Bar, Stacked bar, Full stacked bar, Range bar, Scatter, Bubble, Candlestick, OHLC bars, Waterfall, Box plot.
  * **Value axis**: Value axis the series is scaled by, named pane-number, the number counting within the pane (Main-1, Tracks-1).
  * **Aggregation**: Combines the points in each aggregation interval into one value; none plots every point. Candlestick and OHLC bars combine into the first open, highest high, lowest low and last close; a waterfall and a box plot are never combined. Choices: None, Average, Minimum, Maximum, Sum.
  * **Data points**: Shape of the marker drawn at each data point; none draws no markers. A scatter series always draws its markers: circles when none is chosen. Choices: None, Circle, Cross, Polygon, Square, TriangleUp, TriangleDown.
  * **Custom color**: Color of the series; empty takes the next palette color. A waterfall's totals and a box plot's box show in it; candlestick and OHLC bars show in the theme's success and error colours.
  * **Tag field**: Field whose value replaces the tooltip of a point; empty shows argument and value.
  * **Ignore empty points**: Connects the series across missing values instead of leaving a gap.
  * **Range value 1**: Field for one end of the range in a range area or range bar series. Only when Type is Range area.
  * **Range value 2**: Field for the other end of the range in a range area or range bar series. Only when Type is Range area.
  * **Size field**: Field that sets the bubble size in a bubble series. Only when Type is Bubble.
  * **Open**: Field of the value the period opens with. Where the close is at or above it the candle or bar rises, in the theme's success colour; below it, it falls, in the theme's error colour. Only when Type is Candlestick.
  * **High**: Field of the highest value of the period. Only when Type is Candlestick.
  * **Low**: Field of the lowest value of the period. Only when Type is Candlestick.
  * **Close**: Field of the value the period closes with; a click writes it as the value. Only when Type is Candlestick.
  * **Total field**: Field that flags a row as a total: true, 1 or the text true. A total stands on zero, in the series' colour: at its own value, which the steps after it go on from, or, where its value is empty, at the running total reached. Empty: every row is a step. Only when Type is Waterfall.
  * **Q1**: Field of the first quartile, where the box begins. Only when Type is Box plot.
  * **Median**: Field of the median, the line across the box; a click writes it as the value. Only when Type is Box plot.
  * **Q3**: Field of the third quartile, where the box ends. Only when Type is Box plot.
* **Prepare rows**: What the chart makes of the delivered rows before it draws them: a Pareto, a histogram, a box plot. The rows stay as delivered - deliver them raw, the chart sorts, counts and sums up.
  * **Type**: As delivered: the rows as they come. Pareto: the rows sorted by one value field, largest first, and that field's running share in percent as a line on a value axis of its own from 0 to 100 %. Histogram: the values of one field counted per range, drawn as bars that touch. Box plot: the values of one field for each argument summed up in five numbers - the smallest, the quartiles, the median, the largest -, drawn as a box plot. Choices: As delivered, Pareto, Histogram, Box plot.
  * **Value field**: Field the rows are sorted by and whose running share is drawn; empty takes the first series' value field. The argument axis shows the rows in the sorted order, and every series is drawn in it. The share line and its axis are the chart's own: no series and no value axis is set up for them. Only when Type is Pareto.
  * **Ranges**: Number of equal ranges from the smallest value to the largest, 200 at the most. Empty takes Sturges' rule: one more range each time the number of values doubles (1 + log2 n, rounded up) - 100 values give 8 ranges, 1000 give 11. Not read while a range width is set. Only when Type is Histogram.
  * **Range width**: Width of every range, its edges at whole multiples of the width; empty divides by the number of ranges. A value on an edge counts into the range that begins there, the largest value into the last range. The ranges are worded in the argument axis's label format. Only when Type is Histogram.

</details>

<details>

<summary>X-axis</summary>

* **Title**: Title shown along the argument axis; empty shows none.
* **Argument type**: How argument values are read: numeric as numbers, datetime as dates, string as discrete categories. Choices: Numeric, Date & time, String.
* **Width**: Thickness of the axis line in px.
* **Color**: Color of the axis line; auto keeps the theme's.
* **Visible**: Draws the argument axis line.
* **End on tick**: Ends the axis on a major tick instead of at the data edge.
* **Inverted**: Reverses the axis direction.
* **Tick interval unit**: Unit of the spacing between major ticks on a date-time axis; empty lets the chart choose. Choices: Millisecond, Second, Minute, Hour, Day, Week, Month, Quarter, Year, Automatic.
* **Tick interval**: Number of units between major ticks; takes effect only with a tick interval unit.
* **Aggregation unit**: Unit of the time bucket that series aggregation combines points into; empty sizes buckets by pixel width. Choices: Millisecond, Second, Minute, Hour, Day, Week, Month, Quarter, Year, Automatic.
* **Aggregation interval**: Number of units per aggregation bucket; takes effect only with an aggregation unit.
* **Label**: Labels along the argument axis: layout, format and font.
  * **Visible**: Shows the argument labels along the axis. *Set per screen.*
  * **Display mode**: Layout of labels that would overlap: one row, staggered across two rows, or rotated; horizontal axes only. Choices: Standard, Stagger, Rotate.
  * **Indent from axis**: Gap between the axis line and its labels in px.
  * **Position**: Draws the labels inside the plot area or outside it. Choices: Inside, Outside.
  * **Format**: How the label text is shown: a named format (shortTime, fixedPoint) or a pattern (HH:mm, dd.MM.yyyy, #,##0.0); auto shows the value as is. A pattern shapes the tooltip's argument too.
  * **Size**: Font size of the labels in px. *Set per screen.*
  * **Weight**: Font weight of the labels, 100 (thin) to 900 (black). Range 100 to 900.
  * **Color**: Color of the labels; auto keeps the theme's.
* **Constant lines**: Marker lines drawn up the plot at fixed arguments, such as a point in time; a line outside the arguments shown is not drawn.
  * **Value**: Argument the line is drawn at, as the argument type reads it: a number, a date and time (2026-08-12T15:30:00Z) or a category.
  * **Label**: Text shown next to the line; empty shows no label.
  * **Width**: Thickness of the line in px.
  * **Dash style**: Stroke pattern of the line. Choices: Solid, Dash, Long dash, Dot.
  * **Color**: Color of the line and its label text.
  * **Display behind series**: Draws the line under the series instead of on top.
  * **Label position**: Where the label sits relative to the plot area. Choices: Inside the plot, Outside, above or below the plot.
  * **Label horizontal alignment (inside only)**: Puts the label left or right of the line when it sits inside the plot. Choices: Left of the line, Right of the line.
  * **Label vertical alignment**: End of the line the label sits at. Choices: Top, Bottom.
* **Grid & ticks**: Grid lines and tick marks of the argument axis.
  * **Major grid visible**: Draws a grid line at every major tick.
  * **Major grid color**: Color of the major grid lines; auto keeps the theme's.
  * **Minor grid visible**: Draws grid lines between the major ticks.
  * **Minor grid color**: Color of the minor grid lines; auto keeps the theme's.
  * **Major tick visible**: Draws tick marks at the major ticks.
  * **Major tick color**: Color of the major tick marks; auto keeps the theme's.
  * **Minor tick visible**: Draws smaller tick marks between the major ones.
  * **Minor tick color**: Color of the minor tick marks; auto keeps the theme's.

</details>

<details>

<summary>Y-axes</summary>

* **Panes**: Stacked plot areas that share the argument axis; each holds its own value axes and takes its own height. The legend, title and axis labels are always drawn as set and take their room from the panes: a chart of several panes needs height for each.
  * **Name**: Name of the pane; series and axis names refer to it.
  * **Height**: Height of the pane in px (its width on a rotated plot); empty shares the space left.
  * **Background color**: Background color of the pane behind its series.
  * **Value axes**: Value axes drawn in the pane; a series picks one as pane-1, pane-2 in this order.
    * **Title**: Title shown along the axis; empty shows none.
    * **Position**: Side of the pane the axis is drawn on; top and bottom apply to a rotated plot. Choices: Left, Right, Top, Bottom.
    * **Width**: Thickness of the axis line in px.
    * **Color**: Color of the axis line; auto keeps the theme's.
    * **Start value**: Lowest value shown: the axis starts exactly there. Empty fits the data.
    * **End value**: Highest value shown: the axis ends exactly there. Empty fits the data.
    * **Visible**: Draws the value axis line.
    * **End on tick**: Ends the axis on a major tick instead of at the data edge. Always on while scaling to constant lines; off with a start or end value other than 0.
    * **Inverted**: Reverses the axis direction.
    * **Label**: Labels along the value axis: layout, format and font.
      * **Visible**: Shows the value labels along the axis.
      * **Display mode**: Layout of labels that would overlap: one row, staggered across two rows, or rotated; horizontal axes only. Choices: Standard, Stagger, Rotate.
      * **Indent from axis**: Gap between the axis line and its labels in px.
      * **Position**: Draws the labels inside the plot area or outside it. Choices: Inside, Outside.
      * **Format**: How the label text is shown: a named format (fixedPoint, percent) or a pattern (#,##0.0, HH:mm); auto shows the value as is.
      * **Size**: Font size of the labels in px.
      * **Weight**: Font weight of the labels, 100 (thin) to 900 (black). Range 100 to 900.
      * **Color**: Color of the labels; auto keeps the theme's.
    * **Constant lines**: Marker lines drawn across the plot at fixed values of this axis.
      * **Value**: Axis value the line is drawn at.
      * **Label**: Text shown next to the line; empty shows no label.
      * **Width**: Thickness of the line in px.
      * **Dash style**: Stroke pattern of the line. Choices: Solid, Dash, Long dash, Dot.
      * **Color**: Color of the line and its label text.
      * **Display behind series**: Draws the line under the series instead of on top.
      * **Label position**: Where the label sits relative to the plot area. Choices: Inside the plot, Outside, at the axis.
      * **Label horizontal alignment**: Horizontal placement of the label along the line. Choices: Left, Center (inside only), Right.
      * **Label vertical alignment (inside only)**: Puts the label above or below the line when it sits inside the plot. Choices: Above the line, Below the line.
    * **Grid & ticks**: Grid lines and tick marks of the value axis.
      * **Major grid visible**: Draws a grid line at every major tick.
      * **Major grid color**: Color of the major grid lines; auto keeps the theme's.
      * **Minor grid visible**: Draws grid lines between the major ticks.
      * **Minor grid color**: Color of the minor grid lines; auto keeps the theme's.
      * **Major tick visible**: Draws tick marks at the major ticks.
      * **Major tick color**: Color of the major tick marks; auto keeps the theme's.
      * **Minor tick visible**: Draws smaller tick marks between the major ones.
      * **Minor tick color**: Color of the minor tick marks; auto keeps the theme's.

</details>

<details>

<summary>Legend</summary>

* **Visible**: Shows the legend. *Set per screen.*
* **Title**: Title shown above the legend items; empty shows none.
* **Subtitle**: Smaller text under the legend title; empty shows none.
* **Vertical alignment**: Vertical placement of the legend block in the widget. Choices: Top, Bottom. *Set per screen.*
* **Horizontal alignment**: Horizontal placement of the legend block in the widget. Choices: Right, Center, Left. *Set per screen.*
* **Item text position**: Side of the color marker the item text sits on. Choices: Top, Bottom, Left, Right.
* **Position**: Draws the legend beside the plot area or overlaid inside it. Choices: Outside, Inside. *Set per screen.*
* **Orientation**: Stacks legend items in a column or lays them in a row. Choices: Vertical, Horizontal. *Set per screen.*

</details>

<details>

<summary>Look &amp; feel</summary>

* **Zoom and pan**: disabled: fixed view; enabled: wheel and pinch zoom, drag pans (Shift+drag while Zoom by dragging a window is on); selectable: a lock button above the chart turns zoom on and off. Once zoomed or panned, a reset button above the chart brings the start view back. Choices: Disabled, Enabled, Selectable. *Set per screen.*
* **Zoom along**: The axes zoom and pan act on: both; argument - the argument axis alone (horizontal, vertical in a rotated plot); value - the value axes alone. Zoomed along the argument axis alone, each value axis fits the points in view while Adjust on zoom is on. Choices: Both axes, Horizontal, Vertical. *Set per screen.*
* **Zoom by dragging a window**: While zoom and pan is on, a mouse drag draws a window and zooms into it along the axes Zoom along names; Shift+drag pans. Mouse only: on touch, pinch zooms and a drag pans. *Set per screen.*
* **Scale to fit constant lines**: Extends every value axis to include its constant lines, with 8 % padding so labels never clip. A start or end value holds: the axis ends there, and a line beyond it is not drawn.
* **Synchronize value axes**: Twin axes in one pane share tick positions (grid lines coincide); a range may stretch beyond its data to match. A start or end value other than 0 on one of them wins: every axis keeps its own range and ticks, as in a Pareto and with this off.
* **Show tooltips**: Shows a value popup when hovering a point.
* **Adjust on zoom**: Fits each value axis to the points in view after a zoom or pan along the argument axis; a value axis zoomed itself keeps its range, and so does a start or end value set on it.
* **Auto hide point markers**: Hides point markers when points get too dense.
* **Enable crosshair**: Follows the cursor with crosshair lines and axis value labels. *Set per screen.*
* **Negatives as zeroes**: Plots negative values as zero.
* **Rotate plot**: Swaps the axes: arguments run vertically, values horizontally. *Set per screen.*
* **Disabled**: Ignores all user interaction (zoom, pan, hover, selection).
* **Bar group padding**: Gap between neighboring bar groups as a fraction of the group width, 0 to 1; ignored when a group width is set.
* **Bar group width**: Fixed width of a bar group in px; empty sizes groups from the padding.
* **Inner margin**: Empty space between the plot and the widget edge in px.
* **Palette**: Colors given to the series in order; empty gives shades of the app accent color.

</details>

<!-- /generated -->
