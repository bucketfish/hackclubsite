#!/usr/bin/env python3
"""Download Figma assets locally and update assets.ts with local paths."""

import urllib.request
import os
import re

BASE = "https://www.figma.com/api/mcp/asset"

# All assets: key -> uuid
assets = {
    "heroLeft1":         "86a2f8b5-b09b-4519-be2d-e15b1e649ee7",
    "heroLeft2":         "5390002e-7f55-4eec-ad0e-a03eb7bbb2de",
    "heroLeft3":         "485cd71b-c9d1-4195-b679-bb9b4c764009",
    "heroLeft4":         "485cd71b-c9d1-4195-b679-bb9b4c764009",
    "heroLeft5":         "86a2f8b5-b09b-4519-be2d-e15b1e649ee7",
    "heroLeft6":         "86a2f8b5-b09b-4519-be2d-e15b1e649ee7",
    "heroRight1":        "2d315a96-dd74-4e49-a65a-66a65466a200",
    "heroRight2":        "4bf6613c-8f30-45db-a130-68ecccbff7ff",
    "heroRight3":        "cc86ebba-57ac-49cc-949a-e3bbbc297666",
    "heroRight4":        "4bf6613c-8f30-45db-a130-68ecccbff7ff",
    "heroRight5":        "2d315a96-dd74-4e49-a65a-66a65466a200",
    "heroStickerSmall":  "35a2d624-282e-416c-82fe-e7cc4d3d2b19",
    "heroStickerCircle": "e106dd40-813c-4141-84b3-58119996939f",
    "heroCreature":      "8cdf1dfe-7b5d-41eb-90c4-51027ecc4b13",
    "creatureOverlay":   "19993011-9d5c-4e0e-b3bf-eee721d9793a",
    "creatureOverlay1":  "8cdf1dfe-7b5d-41eb-90c4-51027ecc4b13",
    "backImg1":          "2ec1aeec-021b-4877-b383-942822a23660",
    "backImg2":          "f0324c83-1bda-4c26-a8c2-7d8c744522b0",
    "backImg3":          "e967c5d3-7ff2-4cae-be75-79177efafe4d",
    "backImg4":          "6280ef77-88ac-4ac6-97eb-6fb23f9b4ddb",
    "backImg5":          "04be4d16-e26c-4341-ad5d-75370b7cc4aa",
    "backImg6":          "7f7ff8e8-d90e-4072-8c3d-2af2e11242d1",
    "backImg7":          "d9b1edc1-1a96-44b1-8fa1-2c840c0e07e2",
    "backImg8":          "4277e711-37e7-4f19-a898-a6ea596477ff",
    "backImg9":          "8741702f-9d5b-43bf-9915-e01996b5adf0",
    "backImg10":         "91da7c23-1772-45e2-8caa-d08717ecd541",
    "backImg11":         "48530048-77a0-45bf-b32c-98415d63b332",
    "backImg12":         "14408ec3-fae9-4f41-b2b8-d915c68cb599",
    "backImg13":         "b6adf102-a689-4ee0-b24e-56de7379e68f",
    "backImg14":         "84c42630-aed0-4794-850b-a833f27c7d70",
    "backImg15":         "cb214e03-29ee-4ddf-82ea-d1493e722aa9",
    "backImg16":         "a8ca441e-b36d-4d2d-a50b-0cef6e899099",
    "backImg17":         "043c6c20-d6f3-42f4-99c0-a54dd8089aa6",
    "backImg18":         "a85a8ee0-45f7-4ed9-9d50-f5f115cd3f16",
    "backImg19":         "7c4f8489-9dd3-4b70-b5e2-2c9e6419c366",
    "backImg20":         "5815417f-9a9a-41f9-b88b-57ab3cfdb61e",
    "herePhoto1":        "f8444d0b-ed81-4cf8-982c-1c6f6bbc338e",
    "herePhoto2":        "f79a4af4-6ca9-489c-a996-9e9926714605",
    "herePhoto3":        "684dbcaf-2335-497d-9ad8-a4583475eeba",
    "bigCollage":        "a2d3520e-a754-4857-9a16-72b2cea9c870",
    "eventCard1Logo":    "1d86d452-8803-4955-b767-4cc537f4954e",
    "eventCard2Bg":      "7607ffb9-76a0-476e-9809-0967df2ca838",
    "eventCard2Logo":    "fcec971d-e31a-4473-94f1-3cc0de16c8c7",
    "eventCard3Bg":      "5edbd7de-c06e-45d7-8252-03a4ec39139b",
    "eventCard3Logo":    "b23c509c-f33d-4610-b2ba-2643de912915",
    "eventCard4Bg":      "4806e104-04a1-40a5-a879-f8f9c0d759bf",
    "eventCard4Logo":    "f148acb6-5d0b-44a5-b9a3-17d2a83102c5",
    "eventCard4Badge":   "180eeefc-43e6-4e24-9376-0b64680236a8",
    "donorGithub":       "a85a8ee0-45f7-4ed9-9d50-f5f115cd3f16",
    "donorLogo2":        "c1b70762-3f4b-4dee-af84-276a7e152bec",
    "donorMIT":          "2bc65310-daa7-4e23-9e49-495fe4bf24d9",
    "donorLogoMasked":   "818f733f-dfad-4377-a773-9369f38abf0b",
    "donorLogo4":        "48abe0a7-11fa-42c0-9b55-9284cb0b46ff",
    "donorLogo5":        "6b9bdc81-e3e7-4883-b637-2d0dcbfb22d1",
    "joiningCard1Bg":    "4b87e8d9-ca5d-47ab-992c-a48c5bce8d30",
    "joiningCard1Icon":  "1712ee4e-5bda-4b18-ab1a-dcde8582f1fe",
    "joiningCard2Bg":    "b75eb760-a669-4a0e-967e-c26d351e554b",
    "joiningCard2Icon":  "8f8dd022-efe4-4a08-aff8-78d9942cdb43",
    "joiningCard2Right": "76df8d39-b08d-4573-833b-8800798a77e6",
    "joiningCard3Bg":    "ee65428d-68d3-443e-8ec2-a9f7056cbcaf",
    "joiningCard3Icon":  "e5d62a43-068d-4318-beb9-c7c025dc3266",
    "joiningCard4Bg":    "55370591-becf-4efc-887f-c4b1c69cda4b",
    "joiningCard4Icon":  "6f79a717-487b-4925-ad89-a6ead8ded577",
    "projectsBg":        "8b55502e-f865-422a-86b3-f040b19c9650",
    "bgFade":            "a1a7d778-2bca-4019-9236-8b5d05b76e25",
    "magazineBg":        "3e18ed7c-927c-4de2-bd40-62a7f9b8a545",
    "ellipse1":          "23d9be92-0261-4212-97bc-e4aaa23f0f3b",
    "projectCardPhoto":  "53bce231-6b51-449c-a038-2d51dd741488",
    "videoGroupPhoto":   "077c457d-0594-44cb-8ce5-1c80c7e12664",
    "sticker":           "24e0a1d6-76f5-4724-8c88-82ec167869a8",
    "illustration":      "5e7ef366-3e5c-4994-bd2c-206225475974",
    "hackClubFlag":      "3552ca4b-db4b-4629-bf63-3ff187015bac",
    "hackClubLogoRed":   "59c9c536-5c28-4a9b-8b1f-d6e43affa55a",
    "hereLogoDaydream1": "aa60138d-b1b8-4b70-a1ac-9015d9921001",
    "hereLogoDaydream2": "4808940d-7d3d-4719-b84f-4a951873822c",
    "hereLogoUndercity": "951c497d-c1d4-4ef7-9668-d045077dc836",
    "hereLogoJuice1":    "7d23ac50-62f9-48ea-86f9-38034d2b7ff1",
    "hereLogoJuice2":    "cc0994f5-1a98-4229-b066-72bb54c83bd3",
}

CONTENT_TYPE_EXT = {
    "image/jpeg": ".jpg",
    "image/jpg": ".jpg",
    "image/png": ".png",
    "image/svg+xml": ".svg",
    "image/webp": ".webp",
    "image/gif": ".gif",
}

OUT_DIR = "/Users/tongyu/Desktop/hackclub/public/assets"
os.makedirs(OUT_DIR, exist_ok=True)

# Track uuid -> (filename, ext) to avoid re-downloading duplicates
uuid_to_file = {}

# key -> local path for updating assets.ts
key_to_path = {}

total = len(assets)
done = 0

for key, uuid in assets.items():
    done += 1
    if uuid in uuid_to_file:
        # Reuse already-downloaded file
        local_path = uuid_to_file[uuid]
        key_to_path[key] = local_path
        print(f"[{done}/{total}] {key} → reuse {os.path.basename(local_path)}")
        continue

    url = f"{BASE}/{uuid}"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            content_type = resp.headers.get("Content-Type", "image/png").split(";")[0].strip()
            ext = CONTENT_TYPE_EXT.get(content_type, ".png")
            filename = f"{key}{ext}"
            filepath = os.path.join(OUT_DIR, filename)
            data = resp.read()
            with open(filepath, "wb") as f:
                f.write(data)
            local_path = f"/assets/{filename}"
            uuid_to_file[uuid] = local_path
            key_to_path[key] = local_path
            print(f"[{done}/{total}] {key} → {filename} ({len(data)//1024}KB, {content_type})")
    except Exception as e:
        print(f"[{done}/{total}] ERROR {key}: {e}")
        key_to_path[key] = url  # keep remote URL as fallback

# Update assets.ts
assets_ts_path = "/Users/tongyu/Desktop/hackclub/components/assets.ts"
with open(assets_ts_path) as f:
    content = f.read()

# Replace the BASE constant and u() function with a simple local path helper
new_header = '// Local asset paths (downloaded from Figma)\nconst u = (path: string) => path;\n\n'

# Replace old header
content = re.sub(
    r'// All asset URLs.*?\nconst BASE = .*?\nconst u = .*?\n\n',
    new_header,
    content,
    flags=re.DOTALL,
)

# Replace each u("uuid") with u("/assets/filename.ext")
for key, local_path in key_to_path.items():
    uuid = assets[key]
    # Replace u("uuid") -> u("local_path")
    content = content.replace(f'u("{uuid}")', f'u("{local_path}")', 1)

with open(assets_ts_path, "w") as f:
    f.write(content)

print("\nDone! assets.ts updated with local paths.")
