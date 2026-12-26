import sys,time
from esc import *
sc,obs,ex=monta();json.dump({k:v for k,v in ex.items()},open('ex.json','w'))
import mathutils
l=bpy.data.lights.new('boca','AREA');l.energy=5200;l.size=5;l.color=(.9,.96,1);l.spread=math.radians(150);o=bpy.data.objects.new('boca',l);a=mathutils.Vector((3,173,12.5));o.location=a;o.rotation_euler=(mathutils.Vector((3,161,2.5))-a).to_track_quat('-Z','Y').to_euler();sc.collection.objects.link(o)
cy=sc.cycles;cy.max_bounces=4;cy.diffuse_bounces=4;cy.glossy_bounces=0;cy.transmission_bounces=0;cy.sample_clamp_indirect=4;cy.sample_clamp_direct=0;cy.caustics_reflective=False;cy.use_adaptive_sampling=False
import os;MUE=os.environ.get('MUE')
for n,sp in(('B',int(MUE or 40)),('C',64),('A',int(MUE or 40))):
    if len(sys.argv)>1 and n not in sys.argv[1]: continue
    t=time.time();o,g,lm,S=obs[n];im=bpy.data.images.new('L'+n,S,S,float_buffer=True,alpha=True);im.generated_color=(0,0,0,0)
    for M in bpy.data.materials:
        nd=M.node_tree.nodes
        if 'LM' in nd: nd['LM'].image=im;nd.active=nd['LM'];nd['LM'].select=True
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;o.data.uv_layers.active=o.data.uv_layers['lm'];o.data.uv_layers['lm'].active_render=False
    cy.samples=sp;b=sc.render.bake;b.use_pass_direct=True;b.use_pass_indirect=True;b.use_pass_color=False;b.margin=2;b.margin_type='EXTEND'
    bpy.ops.object.bake(type='DIFFUSE',uv_layer='lm',use_clear=True)
    a=np.empty(S*S*4,np.float32);im.pixels.foreach_get(a);np.save(f'lm{n}.npy',a.reshape(S,S,4)[::-1].astype(np.float16));print(n,'LISTO',round(time.time()-t),a.reshape(-1,4)[:,:3].mean(),flush=True)
