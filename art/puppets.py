# Felt-and-wool puppets and a miniature snow set for Ho Ho Huh?, built by script.
# Original characters in a handmade stop-motion style.
#   blender -b -P art/puppets.py -- char <0-7> <outdir>    eight frames of each action of one puppet, clear background
#   blender -b -P art/puppets.py -- set <out.png>          the snowy set, clear sky
#   blender -b -P art/puppets.py -- logo <out.png>         the title in felt letters
#   blender -b -P art/puppets.py -- all <out.png>          every puppet on the set, to look at
# Env: S = samples (default 64), PX = puppet frame size (default 256), THREADS (default 4).
import bpy, sys, os, math, random
from mathutils import Vector
args = sys.argv[sys.argv.index('--') + 1:]
R = math.radians
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'
try:
    p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
    for d in p.devices: d.use = d.type != 'CPU'
    sc.cycles.device = 'GPU'
except Exception as e: print('gpu', e)
sc.cycles.samples = int(os.environ.get('S', 64)); sc.cycles.use_denoising = True
sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('THREADS', 4))
sc.render.use_persistent_data = True; sc.render.film_transparent = True; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
sc.view_settings.view_transform = 'Standard'

def mat(name, col, rough=.95, sheen=.35, bump=.7, scale=260, wool=True):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = rough
    for k, v in (('Sheen Weight', sheen), ('Sheen Roughness', .5)):
        if k in b.inputs: b.inputs[k].default_value = v
    if wool:
        n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 8
        v = nt.nodes.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = scale * 1.7
        mx = nt.nodes.new('ShaderNodeMath'); mx.operation = 'ADD'; nt.links.new(n.outputs[0], mx.inputs[0]); nt.links.new(v.outputs[0], mx.inputs[1])
        bp = nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .02
        nt.links.new(mx.outputs[0], bp.inputs['Height']); nt.links.new(bp.outputs[0], b.inputs['Normal'])
        cr = nt.nodes.new('ShaderNodeMixRGB'); cr.blend_type = 'MULTIPLY'; cr.inputs[0].default_value = .3   # mottled, like dyed wool
        cr.inputs[1].default_value = (*col, 1); n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 7
        nt.links.new(n2.outputs[0], cr.inputs[2]); nt.links.new(cr.outputs[0], b.inputs['Base Color'])
    return m

M = dict(
    snow=mat('snow', (.8, .84, .95), .8, .6, .35, 90), white=mat('white', (.8, .8, .78)), cream=mat('cream', (.9, .74, .5)),
    navy=mat('navy', (.03, .05, .15)), red=mat('red', (.72, .03, .05)), green=mat('green', (.03, .3, .1)), pine=mat('pine', (.02, .2, .09), bump=.9, scale=160),
    orange=mat('orange', (.95, .36, .03), .85, .3, .4, 150), black=mat('black', (.01, .01, .012), .22, 0, 0, 1, False), eye=mat('eye', (.95, .94, .9), .5, .2, .3, 300),
    coal=mat('coal', (.02, .02, .025)), wood=mat('wood', (.2, .1, .045), .85, .2, .6, 60), gold=mat('gold', (.9, .58, .06)), brown=mat('brown', (.33, .17, .07)),
    tan=mat('tan', (.62, .42, .22)), ginger=mat('ginger', (.5, .24, .07), bump=.9, scale=120), pink=mat('pink', (.95, .4, .5)), skin=mat('skin', (.93, .6, .42), bump=.4),
    blue=mat('blue', (.05, .3, .75)), ice=mat('ice', (.72, .84, .95)), lip=mat('lip', (.5, .03, .05)))

def fuzz(o, length=.035, dens=5200, n=None):
    a = sum(p.area for p in o.data.polygons) * (abs(o.scale.x * o.scale.y * o.scale.z) ** (2 / 3))
    md = o.modifiers.new('fuzz', 'PARTICLE_SYSTEM'); ps = md.particle_system.settings
    ps.type = 'HAIR'; ps.count = n or min(30000, max(300, int(a * dens))); ps.hair_length = length; ps.child_type = 'INTERPOLATED'; ps.rendered_child_count = 6
    ps.roughness_2 = .1; ps.roughness_endpoint = .06; ps.root_radius = .5; ps.tip_radius = .1; ps.radius_scale = .004; ps.brownian_factor = .02; ps.material = 1

def done(o, m, hair, par, sc_=None, rot=None):
    o.data.materials.append(m); bpy.ops.object.shade_smooth()
    if sc_: o.scale = sc_
    if rot: o.rotation_euler = rot
    if hair: fuzz(o, hair if hair > 0 and hair < 1 else .035)
    if par: bpy.context.view_layer.update(); o.parent = par; o.matrix_parent_inverse = par.matrix_world.inverted()
    return o
def ball(loc, r, m, sc_=None, hair=0, par=None, rot=None, seg=40):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=seg, ring_count=seg // 2); return done(bpy.context.object, m, hair, par, sc_, rot)
def cone(loc, r1, r2, d, m, rot=None, hair=0, par=None):
    bpy.ops.mesh.primitive_cone_add(radius1=r1, radius2=r2, depth=d, location=loc, vertices=40); return done(bpy.context.object, m, hair, par, None, rot)
def ring(loc, R_, r, m, hair=0, par=None, rot=None, sc_=None):
    bpy.ops.mesh.primitive_torus_add(location=loc, major_radius=R_, minor_radius=r, major_segments=40, minor_segments=14); return done(bpy.context.object, m, hair, par, sc_, rot)
def stick(a, b, r, m, par=None, hair=0):
    a, b = Vector(a), Vector(b); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d.length, location=(a + b) / 2, vertices=14)
    o = bpy.context.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler(); ball(b, r, m, par=par, seg=12); return done(o, m, hair, par)
def empty(loc, par=None):
    e = bpy.data.objects.new('e', None); sc.collection.objects.link(e); e.location = loc
    if par: bpy.context.view_layer.update(); e.parent = par; e.matrix_parent_inverse = par.matrix_world.inverted()
    return e
def on(c, r, s, dx, dz, out=0):
    """A point on the front of a squashed ball: centre c, radius r, scale s, at sideways dx and up dz."""
    k = max(0, 1 - (dx / (s[0] * r)) ** 2 - (dz / (s[2] * r)) ** 2) ** .5
    return (c[0] + dx, c[1] - s[1] * r * k - out, c[2] + dz)
EYES = []
ARMS, FEET = [], []             # (pivot, side, how far it lifts in degrees) and (pivot, side, resting place)
def arm(s, loc, root, up): e = empty(loc, root); ARMS.append((e, s, up)); return e
def foot(s, loc, root): e = empty(loc, root); FEET.append((e, s, Vector(loc))); return e
def eyes(c, r, s, dx, dz, er, par, look=(0, 0)):
    for sx in (-1, 1):
        p = on(c, r, s, sx * dx, dz, .012); tilt = (R(-math.degrees(math.asin(min(1, dz / (s[2] * r)))) * .6), 0, R(sx * 22))
        e = empty(p, par); e.rotation_euler = tilt; EYES.append(e)
        ball(p, er, M['eye'], (1, .5, 1.12), par=e, rot=tilt, seg=28)
        ball((p[0] + look[0] * er * .25, p[1] - er * .42, p[2] + look[1] * er * .25), er * .5, M['black'], (1, .45, 1.1), par=e, rot=tilt, seg=20)
def smile(c, r, s, z, w, m, par, n=7, br=.022, dip=.07):
    for k in range(n):
        t = k / (n - 1) * 2 - 1; ball(on(c, r, s, t * w, z - dip * (1 - t * t), .005), br, m, par=par, seg=10)
def star(loc, r, m, par=None):
    v = [(math.sin(i * math.pi / 5) * (r if i % 2 == 0 else r * .45), 0, math.cos(i * math.pi / 5) * (r if i % 2 == 0 else r * .45)) for i in range(10)] + [(0, -r * .32, 0), (0, r * .32, 0)]
    me = bpy.data.meshes.new('star'); me.from_pydata(v, [], [(i, (i + 1) % 10, 10) for i in range(10)] + [((i + 1) % 10, i, 11) for i in range(10)])
    o = bpy.data.objects.new('star', me); sc.collection.objects.link(o); o.location = loc; bpy.context.view_layer.objects.active = o
    o.data.materials.append(m); fuzz(o, .02)
    if par: bpy.context.view_layer.update(); o.parent = par; o.matrix_parent_inverse = par.matrix_world.inverted()
    return o
def scarf(root, m, z=1.22, R_=.42, side=1):
    ring((0, 0, z), R_, .11, m, .03, root, sc_=(1, 1, 1.1))
    cone((side * .26, -R_ - .02, z - .3), .1, .12, .5, m, (R(14), R(side * -12), 0), .03, root)
def hat(head, m, top=2.36, r=.5, lean=1):
    ring((0, 0, top - .12), r * .92, .1, M['white'], .05, head, sc_=(1, 1, .9), rot=(R(-8), 0, 0))
    cone((lean * .06, .04, top + .22), r * .88, r * .42, .6, m, (R(-8), R(lean * 12), 0), .03, head)
    cone((lean * .3, .06, top + .62), r * .42, r * .12, .5, m, (R(-8), R(lean * 55), 0), .03, head)
    ball((lean * .56, .06, top + .72), .14, M['white'], hair=.06, par=head)

HC, HR = (0, 0, 1.8), .6          # the usual head: centre and radius
def base(body, belly=None, bs=(1, .9, 1.05), hs=(1, .95, .95), head_m=None, br=.62):
    root = empty((0, 0, 0)); head = empty((0, 0, 1.22), root)
    ball((0, 0, .7), br, M[body], bs, 1, root)
    if belly: ball((0, -.2, .64), br * .78, M[belly], (bs[0] * .9, bs[1] * .8, bs[2]), 1, root)
    ball(HC, HR, M[head_m or body], hs, 1, head)
    return root, head
def limbs(root, sleeve, shoe, ax=.66, fy=1.4):
    for s in (-1, 1):
        ball((s * ax, -.05, .82), .34, M[sleeve], (.34, .5, 1), 1, arm(s, (s * (ax - .1), -.05, 1.08), root, 125), (0, R(s * -24), 0))
        ball((s * .3, -.26, .1), .22, M[shoe], (1, fy, .5), 1, foot(s, (s * .3, -.1, .1), root))

def reindeer():
    root, head = base('brown', 'cream'); limbs(root, 'brown', 'wood')
    ball((0, -.4, 1.66), .32, M['cream'], (1.1, .85, .8), 1, head); ball((0, -.69, 1.75), .1, M['coal'], (1.2, .8, .9), 1, head)
    eyes(HC, HR, (1, .95, .95), .24, .16, .13, head)
    for s in (-1, 1):
        ball((s * .62, .02, 2.02), .22, M['brown'], (1, .35, .6), 1, head, (0, R(s * -28), 0)); ball((s * .63, -.06, 2.02), .13, M['pink'], (1, .3, .6), 0, head, (0, R(s * -28), 0))
        a = Vector((s * .26, 0, 2.3)); b = a + Vector((s * .2, 0, .5)); stick(a, b, .055, M['tan'], head, .02)
        stick(b, b + Vector((s * .26, 0, .22)), .045, M['tan'], head, .02); stick(a + Vector((s * .1, 0, .26)), a + Vector((s * -.1, 0, .52)), .045, M['tan'], head, .02)
        stick(b, b + Vector((s * -.05, 0, .3)), .045, M['tan'], head, .02)
    scarf(root, M['green'], side=-1); ball((0, -.56, 1.02), .09, M['gold'], par=root, seg=20, hair=.012)
    return root, head
def snowman():
    root, head = base('white', None, (1.05, 1, 1.02), (.95, .95, .92)); hc, hs = HC, (.95, .95, .92)
    eyes(hc, HR, hs, .2, .16, .11, head); cone((0, -.78, 1.8), .085, 0, .46, M['orange'], (R(90), 0, 0), .012, head)
    smile(hc, HR, hs, -.16, .22, M['coal'], head, 6, .03, .08)
    for k in range(3): ball(on((0, 0, .7), .62, (1.05, 1, 1.02), 0, -.2 + k * .22, .01), .05, M['coal'], par=root, seg=14)
    ring((0, 0, 2.27), .34, .06, M['coal'], .02, head, (0, R(7), 0), (1.25, 1.25, .5)); cone((.05, 0, 2.58), .3, .33, .56, M['coal'], (0, R(7), 0), .02, head); ring((.03, 0, 2.4), .31, .05, M['red'], .02, head, (0, R(7), 0))
    scarf(root, M['red'])
    for s in (-1, 1):
        a = Vector((s * .55, 0, .95)); b = a + Vector((s * .55, -.05, .42)); e = arm(s, a, root, 38); stick(a, b, .035, M['wood'], e)
        stick(b - Vector((s * .15, 0, .12)), b + Vector((s * -.02, 0, .12)), .024, M['wood'], e)
    return root, head
def penguin():
    root, head = base('navy', 'white', (.95, .86, 1.1)); hs = (1, .95, .95)
    ball((0, -.2, 1.74), .46, M['white'], (.95, .72, .9), 1, head); eyes(HC, HR, hs, .2, .1, .13, head)
    cone((0, -.68, 1.66), .13, 0, .3, M['orange'], (R(90), 0, 0), .012, head)
    for s in (-1, 1):
        ball((s * .6, 0, 1.84), .2, M['red'], (.6, 1, 1), .06, head)
        ball((s * .68, 0, .8), .42, M['navy'], (.28, .5, 1), 1, arm(s, (s * .56, 0, 1.12), root, 110), (0, R(s * -22), 0)); ball((s * .3, -.28, .08), .24, M['orange'], (1, 1.4, .4), 1, foot(s, (s * .3, -.1, .08), root))
    ring((0, 0, 1.9), .6, .04, M['red'], .012, head, (0, R(90), R(90)))
    return root, head
def gingerbread():
    bs, hs = (1, .5, 1), (1.05, .5, 1)
    root, head = base('ginger', None, bs, hs); eyes(HC, HR, hs, .22, .1, .12, head); smile(HC, HR, hs, -.18, .2, M['white'], head, 9, .028)
    for s in (-1, 1):
        ball(on(HC, HR, hs, s * .4, -.12, .0), .09, M['pink'], (1, .4, 1), .012, head)
        a = arm(s, (s * .45, 0, 1.0), root, 60); f = foot(s, (s * .32, 0, .3), root); ball((s * .68, 0, .95), .3, M['ginger'], (1.2, .5, .7), 1, a, (0, R(s * 28), 0)); ball((s * .32, 0, .16), .28, M['ginger'], (.8, .5, 1.1), 1, f)
        for k in range(5): ball((s * (.78 + k * .035), -.13, 1.0 + (k - 2) * .07 + s * 0), .032, M['white'], par=a, seg=10)
        for k in range(5): ball((s * .32 + (k - 2) * .08, -.14, .12 + (.03 if k % 2 else -.03)), .032, M['white'], par=f, seg=10)
    for k in range(11): ball(on(HC, HR, hs, (k - 5) * .085, .36 + (.035 if k % 2 else -.035), .005), .032, M['white'], par=head, seg=10)
    for k, m in enumerate(('red', 'green', 'red')): ball(on((0, 0, .7), .62, bs, 0, .28 - k * .24, .01), .07, M[m], (1, .6, 1), .012, root)
    return root, head
def elf():
    root, head = base('green', None, head_m='skin'); limbs(root, 'green', 'red'); hs = (1, .95, .95)
    eyes(HC, HR, hs, .22, .06, .125, head); ball(on(HC, HR, hs, 0, -.1, .02), .075, M['pink'], hair=.012, par=head); smile(HC, HR, hs, -.24, .17, M['lip'], head)
    for s in (-1, 1):
        cone((s * .7, .02, 1.86), .16, 0, .5, M['skin'], (0, R(s * 68), 0), .012, head)
        ball((s * .72, -.08, .56), .13, M['red'], hair=.03, par=ARMS[(s + 1) // 2][0])
    hat(head, M['green']); ring((0, 0, 1.22), .42, .09, M['red'], .03, root)
    for k in range(2): ball(on((0, 0, .7), .62, (1, .9, 1.05), 0, .12 - k * .26, .01), .055, M['gold'], par=root, hair=.012, seg=14)
    return root, head
def bear():
    root, head = base('white', None, bs=(1.05, .95, 1.05)); limbs(root, 'white', 'white', fy=1.2); hs = (1, .95, .95)
    ball((0, -.4, 1.66), .3, M['ice'], (1.1, .8, .8), 1, head); ball((0, -.66, 1.74), .09, M['black'], (1.3, .8, .9), par=head, seg=20)
    eyes(HC, HR, hs, .24, .16, .12, head); smile((0, -.4, 1.66), .3, (1.1, .8, .8), -.08, .13, M['coal'], head, 6, .02, .05)
    for s in (-1, 1): ball((s * .44, 0, 2.28), .2, M['white'], (1, .6, 1), 1, head); ball((s * .44, -.1, 2.28), .11, M['ice'], (1, .4, 1), 0, head)
    scarf(root, M['blue'])
    return root, head
def santa():
    root, head = base('red', None, head_m='skin'); limbs(root, 'red', 'coal'); hs = (1, .95, .95)
    eyes(HC, HR, hs, .22, .12, .12, head); ball(on(HC, HR, hs, 0, -.04, .03), .09, M['pink'], hair=.012, par=head)
    ball((0, -.3, 1.48), .44, M['white'], (1.05, .7, .85), .09, head)
    for s in (-1, 1): ball((s * .14, -.6, 1.66), .13, M['white'], (1.3, .7, .7), .05, head, (0, R(s * 20), 0)); ball((s * .72, -.08, .56), .14, M['white'], hair=.05, par=ARMS[(s + 1) // 2][0])
    hat(head, M['red'], lean=-1); ring((0, 0, .62), .6, .07, M['coal'], .012, root, sc_=(1, .9, 1.4)); ball((0, -.6, .62), .09, M['gold'], (1, .4, 1), .012, root, seg=12)
    ring((0, 0, .18), .5, .11, M['white'], .05, root, sc_=(1, .9, 1))
    return root, head
def tree():
    root = empty((0, 0, 0)); head = empty((0, 0, .5), root)
    cone((0, 0, .22), .16, .16, .45, M['wood'], par=root, hair=.012)
    for k, (z, r, d) in enumerate(((.95, .95, 1.1), (1.6, .76, 1.0), (2.2, .56, .95))): cone((0, 0, z), r, 0, d, M['pine'], hair=.05, par=head)
    for s in (-1, 1):                      # the face sits on the middle tier, which leans back about 37 degrees
        p = (s * .19, -.5, 1.5); e = empty(p, head); e.rotation_euler = (R(-37), 0, 0); EYES.append(e)
        ball(p, .13, M['eye'], (1, .5, 1.12), par=e, rot=(R(-37), 0, 0), seg=28); ball((p[0], p[1] - .05, p[2] + .035), .065, M['black'], (1, .45, 1.1), par=e, rot=(R(-37), 0, 0), seg=20)
    for k in range(7): t = k / 6 * 2 - 1; z = 1.27 - .06 * (1 - t * t); ball((t * .19, -.76 * (2.1 - z) + .0, z), .026, M['coal'], par=head, seg=10)
    for x, z, m in ((-.5, .62, 'red'), (.52, .66, 'gold'), (-.3, 1.4, 'gold'), (.34, 1.32, 'red'), (-.16, 2.0, 'red'), (.2, 1.92, 'blue'), (0, .5, 'blue')):
        ball((x, -(1 - abs(x)) * .42 - .12, z), .085, M[m], hair=.012, par=head, seg=20)
    star((0, -.02, 2.82), .3, M['gold'], head)
    return root, head
CHARS = [reindeer, snowman, penguin, gingerbread, elf, bear, santa, tree]

def lights(k=1.0, target=(0, 0, 1.4)):
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; bg = w.node_tree.nodes['Background']
    bg.inputs[0].default_value = (.62, .7, 1, 1); bg.inputs[1].default_value = .32
    def lamp(loc, e, col, size):
        l = bpy.data.lights.new('l', 'AREA'); l.energy = e * k; l.color = col; l.size = size; o = bpy.data.objects.new('l', l); sc.collection.objects.link(o); o.location = loc
        o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    lamp((-4, -6, 6), 1500, (1, .9, .74), 3.5); lamp((5, -4, 2.5), 260, (.7, .82, 1), 5); lamp((3, 5, 5), 900, (1, .86, .7), 2.5)
def camera(loc, aim, lens, f=None, focus=0):
    cam = bpy.data.cameras.new('c'); co = bpy.data.objects.new('c', cam); sc.collection.objects.link(co); sc.camera = co; cam.lens = lens
    co.location = loc; co.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    if f: cam.dof.use_dof = True; cam.dof.focus_distance = focus; cam.dof.aperture_fstop = f
CLIPS = ['idle', 'walk', 'cheer', 'wave', 'think']
def pose(root, head, k, n=8, seed=0, clip='idle'):
    """One frame of a looping action. Everything carries a little hand-moved wobble."""
    rnd = random.Random(seed * 100 + k); t = k / n * 2 * math.pi; j = lambda a: R(rnd.uniform(-a, a)); sn, cs = math.sin, math.cos
    lift = lambda s, f, up: (0, R(-s * up * f) + j(1.5), 0)
    root.location.z = 0; root.scale = (1, 1, 1 + .02 * sn(2 * t)); limp = not ARMS      # the tree has no arms, so it leans more
    root.rotation_euler = (j(.5), R(3.5 * sn(t)) + j(.5), j(.8)); head.rotation_euler = (R(3 * cs(t)) + j(.6), R(5 * sn(t + 1)) + j(.6), R(5 * sn(t + 2)))
    for e, s, up in ARMS: e.rotation_euler = lift(s, .1 + .07 * sn(t + s), up)
    for e, s, at in FEET: e.location = at
    for e in EYES: e.scale = (1, 1, .12 if k == n - 3 and clip in ('idle', 'think') else 1)
    if clip == 'walk':        # to the right, seen three-quarters; the game flips it to go left
        root.rotation_euler = (R(3), R(8 * sn(t)) + j(.6), R(52)); root.location.z = .05 * abs(sn(t)); head.rotation_euler = (j(1), R(-5 * sn(t)), R(-14))
        for e, s, up in ARMS: e.rotation_euler = (R(38 * s * cs(t)), R(-s * 10), 0)
        for e, s, at in FEET: e.location = at + Vector((0, .2 * s * cs(t), .12 * max(0, -s * sn(t))))
    elif clip == 'cheer':     # crouch, spring, arms up; the game adds the height
        z = (.88, 1, 1.04, 1.03, 1.04, 1, .9, .96)[k]; f = (.25, .7, 1, .82, 1, .8, .5, .25)[k]
        root.scale = (1 / z ** .5, 1 / z ** .5, z); root.rotation_euler = (0, R((9 if limp else 4) * sn(t)), j(1)); head.rotation_euler = (R(-6), R(5 * sn(2 * t)), 0)
        for e, s, up in ARMS: e.rotation_euler = lift(s, f, up)
        for e, s, at in FEET: e.location = at + Vector((s * .04, 0, -.05 if 1 < k < 5 else 0))
    elif clip == 'wave':
        f = (.55, .95, .72, 1, .72, 1, .85, .5)[k]; root.rotation_euler = (0, R(-3 + (9 * sn(2 * t) if limp else 0)), j(.8)); head.rotation_euler = (R(-2), R(7 + 2 * sn(t)), j(1))
        for e, s, up in ARMS: e.rotation_euler = lift(s, f if s > 0 else .1, up)
    elif clip == 'think':     # head on one side, a hand up to the chin
        root.rotation_euler = (0, R(2 * sn(t)), R(6)); head.rotation_euler = (R(-5 + 2 * sn(t)), R(-10 + 3 * sn(t)), R(8 + 5 * cs(t)))
        for e, s, up in ARMS:
            if s < 0: e.rotation_euler = (R(-112 + 5 * sn(2 * t)), 0, R(38)) if up > 100 else lift(s, .8 + .15 * sn(2 * t), up)
def ground(size=60, y=12):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, y, 0)); g = bpy.context.object; g.data.materials.append(M['snow'])
    bpy.ops.object.modifier_add(type='SUBSURF'); g.modifiers[-1].subdivision_type = 'SIMPLE'; g.modifiers[-1].levels = g.modifiers[-1].render_levels = 7
    t = bpy.data.textures.new('drift', 'CLOUDS'); t.noise_scale = 3.5; d = g.modifiers.new('d', 'DISPLACE'); d.texture = t; d.strength = .8; d.mid_level = .5; bpy.ops.object.shade_smooth()
def pine(x, y, s):
    for k in range(3): cone((x, y, s * (.75 + k * .62)), s * (.85 - k * .2), 0, s * 1.1, M['pine'], hair=.025 * s if y < 17 else 0)
    cone((x, y, s * .15), s * .12, s * .12, s * .5, M['wood']); ball((x, y, s * 2.58), s * .15, M['snow'], hair=.04)

what = args[0]
if what == 'char':
    i = int(args[1]); out = args[2]; px = int(os.environ.get('PX', 256)); sc.render.resolution_x = sc.render.resolution_y = px
    root, head = CHARS[i](); lights(1.3); tall = i in (3, 4, 6); camera((0, -24, 2.6), (0, 0, 1.68 if tall else 1.58), 217 if tall else 235)   # a wider shot, so no hat is cut off
    for clip in os.environ.get('CLIPS', ' '.join(CLIPS)).split():
        for k in map(int, os.environ.get('FR', '0 1 2 3 4 5 6 7').split()):
            pose(root, head, k, seed=i, clip=clip); sc.render.filepath = os.path.join(out, f'{i}_{clip}_{k}.png'); bpy.ops.render.render(write_still=True)
elif what == 'set':
    # Lower quarter: drifts of snow, where the puppets stand. The trees stand along the horizon, above the puppets'
    # heads, so no puppet is ever in front of one; and at the two sides, so the middle stays clear for the words.
    random.seed(11); sc.render.resolution_x, sc.render.resolution_y = 1920, 1080; ground()
    for x, y, s in ((-19.6, 31, 4.6), (-14.2, 33, 3), (-17.6, 36, 3.7), (-23.5, 36, 5), (-11.4, 37, 2.1), (19.8, 31, 4.5), (14.6, 33, 2.9), (17.8, 36, 3.8), (23.6, 36, 5), (11.8, 37, 2)): pine(x, y, s)
    lights(2.3, (0, 6, 1)); camera((0, -9.5, 2.3), (0, 6, 4.07), 34, 4, 38)
    sc.render.filepath = args[1]; bpy.ops.render.render(write_still=True)
elif what == 'logo':
    # The title as padded felt letters stitched on a dark felt backing, with an elf hat on the first letter.
    sc.render.resolution_x, sc.render.resolution_y = 1470, 930
    M['ink'] = mat('ink', (.1, .03, .06)); font = bpy.data.fonts.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'TitanOne-Regular.ttf'))
    def word(t, x, z, size, rot, m):
        for back in (1, 0):
            c = bpy.data.curves.new('t', 'FONT'); c.body = t; c.font = font; c.size = size; c.align_x = 'CENTER'
            c.extrude = .1 if back else .2; c.bevel_depth = .05 if back else .1; c.bevel_resolution = 4; c.offset = .16 if back else -.02
            o = bpy.data.objects.new('t', c); sc.collection.objects.link(o); o.location = (x, .25 if back else 0, z); o.rotation_euler = (R(90), R(-rot), 0)
            bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.object.convert(target='MESH'); o = bpy.context.object; o.select_set(False)
            o.data.materials.append(M['ink'] if back else m); bpy.ops.object.shade_smooth()
            if not back: fuzz(o, .03, 3000)
    word('HO', -2.2, .9, 2.3, -8, M['white']); word('HO', 1.6, 1.1, 2.3, 5, M['gold']); word('HUH?', -.1, -1.9, 3.3, -3, M['white'])
    e = empty((0, 0, 0)); hat(e, M['green'], top=0, r=.5); e.location = (-2.9, -.05, 2.62); e.rotation_euler = (0, R(7), 0); e.scale = (1.5, 1.5, 1.5)
    lights(2.2, (0, 0, 0)); camera((-.35, -30, .45), (-.35, 0, .45), 50); sc.camera.data.type = 'ORTHO'; sc.camera.data.ortho_scale = 12.6
    sc.render.filepath = args[1]; bpy.ops.render.render(write_still=True)
else:
    random.seed(11); sc.render.resolution_x, sc.render.resolution_y = 1920, 1080; sc.render.film_transparent = False; ground()
    for x, y, s in ((-8, 8, 2.5), (-5, 12, 2.1), (8, 8, 2.6), (5, 13, 2), (0, 16, 2.6), (-11, 14, 3.2), (11, 15, 3.3)): pine(x, y, s)
    for i, f in enumerate(CHARS):
        root, head = f(); root.location = ((i - 3.5) * 1.75, (i % 2) * .5, 0); pose(root, head, i, seed=i)
    lights(3.2, (0, 0, 1.4)); sc.world.node_tree.nodes['Background'].inputs[0].default_value = (.25, .4, .9, 1); sc.world.node_tree.nodes['Background'].inputs[1].default_value = .7
    camera((0, -19, 3), (0, 0, 1.45), 46, 4, 19)
    sc.render.filepath = args[1]; bpy.ops.render.render(write_still=True)
