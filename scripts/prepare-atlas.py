"""Prepare the local visual atlas. Optional maintenance tool: Python, numpy, opencv-python.

Pass the downloaded, pinned geoBoundaries simplified GeoJSON as the sole argument.
The site build consumes the generated file and does not need GIS dependencies.
"""
import json
import math
from pathlib import Path
import re
import sys

import cv2
import numpy as np

OUTPUT = Path(__file__).resolve().parents[1] / "public" / "atlas" / "india.json"
features = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))["features"]
shape_records = {}
for feature in features:
    name = feature["properties"]["shapeName"].replace("&", "and")
    if name == "Andaman and Nicobar":
        name += " Islands"
    slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")
    geometry = feature["geometry"]
    polygons = geometry["coordinates"] if geometry["type"] == "MultiPolygon" else [geometry["coordinates"]]
    paths = []
    best_area = 0
    best_center = [0, 0]
    bounds = [math.inf, math.inf, -math.inf, -math.inf]
    for polygon in polygons:
        for ring in polygon:
            points = np.asarray([[60 + (lon - 68) * 18, 35 + (37.1 - lat) * 19.4] for lon, lat in ring], dtype=np.float32)
            # Keep small islands and enclaves even at national overview scale.
            tolerance = min(0.29, max(float(np.ptp(points, axis=0).min()), 0.01) * 0.04)
            corners = cv2.approxPolyDP(points, tolerance, True).reshape(-1, 2)
            if len(corners) < 3:
                corners = points
            bounds = [min(bounds[0],float(points[:,0].min())),min(bounds[1],float(points[:,1].min())),max(bounds[2],float(points[:,0].max())),max(bounds[3],float(points[:,1].max()))]
            def number(value):
                return f"{value:.1f}".removesuffix(".0")
            paths.append("M" + " ".join(f"{number(x)},{number(y)}" for x, y in corners) + "Z")
            area = cv2.contourArea(points)
            if area > best_area:
                # Interior annotation anchor, in drawing units, not a city coordinate.
                best_area = area
                center_bounds = cv2.boundingRect(corners)
                x, y, width, height = center_bounds
                mask = np.zeros((height+2, width+2), np.uint8)
                cv2.fillPoly(mask, [np.rint(corners-[x-1, y-1]).astype(np.int32)], 1)
                _, _, _, interior = cv2.minMaxLoc(cv2.distanceTransform(mask, cv2.DIST_L2, 5))
                best_center = [x+interior[0]-1, y+interior[1]-1]
    shape_records[slug] = {"d": "".join(paths), "center": best_center, "bounds": [round(v,2) for v in bounds]}
assert len(shape_records) == 36
OUTPUT.write_text(json.dumps(dict(sorted(shape_records.items())), separators=(",", ":")), encoding="utf-8")
