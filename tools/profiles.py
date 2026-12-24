# Builds profiles/<id>.mobileconfig (iPhone Home Screen installs) from icons/<id>.png.
# Run after changing an app's icon or address: python3 tools/profiles.py
import plistlib, uuid, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
APPS = {  # id: (name, address)
    'spot-plus': ('Spot+', 'https://coye2.github.io/spot-plus/'),
    'iro': ('Iro', 'https://iro.pwr97pnmkn.workers.dev/'),
    'pixl': ('PIXL', 'https://www.pixl.games/'),
    'mochi': ('Mochi', 'https://coye2.github.io/nxi-phone/'),
    'kinako': ('kinako', 'https://cfterm.pwr97pnmkn.workers.dev/'),
    'ube': ('Ube', 'https://ube.pwr97pnmkn.workers.dev/'),
    'snappy': ('Snappy', 'https://snappy.pwr97pnmkn.workers.dev/'),
    'hyoryu': ('HYORYU', 'https://hyoryu.pwr97pnmkn.workers.dev/'),
    'poptropica': ('Poptropica Islands', 'https://pop-islands.pwr97pnmkn.workers.dev/'),
}
ns = uuid.UUID('6f1d3c0e-5b1a-4c3e-9a57-2b8e0b7f4a10')
for id, (name, url) in APPS.items():
    clip = {'FullScreen': True, 'Icon': (root / 'icons' / f'{id}.png').read_bytes(), 'IgnoreManifestScope': True,
            'IsRemovable': True, 'Label': name, 'PayloadDisplayName': name, 'PayloadIdentifier': f'app.bento.{id}.clip',
            'PayloadType': 'com.apple.webClip.managed', 'PayloadUUID': str(uuid.uuid5(ns, id + '.clip')).upper(),
            'PayloadVersion': 1, 'Precomposed': True, 'URL': url}
    prof = {'PayloadContent': [clip],
            'PayloadDescription': f'Adds {name} to your Home Screen as a fullscreen app. It only adds an icon: nothing else on your device changes, and you can remove it any time in Settings > General > VPN & Device Management.',
            'PayloadDisplayName': name, 'PayloadIdentifier': f'app.bento.{id}', 'PayloadOrganization': 'Bento',
            'PayloadRemovalDisallowed': False, 'PayloadType': 'Configuration',
            'PayloadUUID': str(uuid.uuid5(ns, id)).upper(), 'PayloadVersion': 1}
    (root / 'profiles' / f'{id}.mobileconfig').write_bytes(plistlib.dumps(prof))
    print('profile', id)
