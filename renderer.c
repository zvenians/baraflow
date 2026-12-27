// Orthographic fallback for browsers without hardware 3D.
// Build with zig cc -target wasm32-freestanding -O3 -nostdlib -Wl,--no-entry -Wl,--export-dynamic renderer.c -o dist/render.wasm
#define API __attribute__((visibility("default")))
#define MAX 1200000
typedef unsigned int U;
typedef struct {float x,y,z;} V;
static V pts[30000],norm[30000],surface[MAX];
static float depth[MAX];
static U pixels[MAX],base[MAX],ids[MAX];
static int w,h;
static inline float clamp(float x){return x<0?0:x>1?1:x;}
static inline float absf(float x){return __builtin_fabsf(x);}
static inline float sq(float x){return x*x;}
static inline float root(float x){return __builtin_sqrtf(x);}
API U* begin(int width,int height){
 w=width;h=height;
 for(int i=0;i<w*h;i++){depth[i]=-100000;pixels[i]=0;ids[i]=0;}
 return pixels;
}
API U pick(int x,int y){return x>=0&&y>=0&&x<w&&y<h?ids[y*w+x]:0;}
static float mat[16];
API float* matrix(){return mat;}
API void mesh(V* p,V* n,U* index,int count,int length,U color,U id){
 if(count>30000)return;
 float *a=mat;
 for(int i=0;i<count;i++){
 V b=p[i],c=n[i];
 pts[i]=(V){a[0]*b.x+a[4]*b.y+a[8]*b.z+a[12],a[1]*b.x+a[5]*b.y+a[9]*b.z+a[13],a[2]*b.x+a[6]*b.y+a[10]*b.z+a[14]};
 norm[i]=(V){a[0]*c.x+a[4]*c.y+a[8]*c.z,a[1]*c.x+a[5]*c.y+a[9]*c.z,a[2]*c.x+a[6]*c.y+a[10]*c.z};
 }
 for(int j=0;j<length;j+=3){
 U ia=index[j],ib=index[j+1],ic=index[j+2];
 V A=pts[ia],B=pts[ib],C=pts[ic];
 float dx=B.x-A.x,dy=B.y-A.y,ex=C.x-A.x,ey=C.y-A.y,D=dx*ey-dy*ex;
 if(absf(D)<.003f)continue;
 float ux=ey/D,vx=-dy/D,uy=-ex/D,vy=dx/D;
 int xmin=__builtin_ceilf(__builtin_fminf(A.x,__builtin_fminf(B.x,C.x))),xmax=__builtin_fmaxf(A.x,__builtin_fmaxf(B.x,C.x));
 int ymin=__builtin_ceilf(__builtin_fminf(A.y,__builtin_fminf(B.y,C.y))),ymax=__builtin_fmaxf(A.y,__builtin_fmaxf(B.y,C.y));
 if(xmin<0)xmin=0;if(ymin<0)ymin=0;if(xmax>=w)xmax=w-1;if(ymax>=h)ymax=h-1;
 V na=norm[ia],nb=norm[ib],nc=norm[ic];
 for(int y=ymin;y<=ymax;y++){
 float u=ux*(xmin-A.x)+uy*(y-A.y),v=vx*(xmin-A.x)+vy*(y-A.y);
 for(int x=xmin,k=y*w+xmin;x<=xmax;x++,k++,u+=ux,v+=vx){
 float t=1-u-v;
 if(u<-.0001f||v<-.0001f||t<-.0001f)continue;
 float z=A.z*t+B.z*u+C.z*v;
 if(z<=depth[k])continue;
 depth[k]=z;base[k]=color;ids[k]=id;
 surface[k]=(V){na.x*t+nb.x*u+nc.x*v,na.y*t+nb.y*u+nc.y*v,na.z*t+nb.z*u+nc.z*v};
 }
 }
 }
}
static int offset[16][2]={{2,1},{-1,2},{-2,-1},{1,-2},{5,-3},{3,5},{-5,3},{-3,-5},{11,4},{-4,11},{-11,-4},{4,-11},{18,-13},{13,18},{-18,13},{-13,-18}};
API void finish(int fine,U active){
 for(int i=0;i<w*h;i++){
 if(!ids[i])continue;
 V N=surface[i];float inv=(N.z<0?-1:1)/root(.000001f+N.x*N.x+N.y*N.y+N.z*N.z);
 float x=N.x*inv,y=N.y*inv,z=N.z*inv;
 float ao=0;
 int samples=fine?16:8;
 for(int j=0;j<samples;j++){
 int a=offset[j][0],b=offset[j][1],k=i+a+b*w;if((U)k>=(U)(w*h))continue;
 float d=depth[k]-depth[i];
 if(absf(d)>68)continue;
 ao+=clamp((x*a+y*b+z*d-.45f)/root(a*a+b*b+d*d))*(1-absf(d)*.014f);
 }
 float shade=1-clamp(ao*(1.88f/samples))*.9f;
 U c=base[i];int painted=c==0xf9a409;
 float light=clamp(-.51f*x-.78f*y+.39f*z);
 float rim=clamp(.84f*x-.46f*y-.1f*z);
 float band=absf(2*z*y+.69f);
 float shine=1/(1+sq(band*11));
 float hot=clamp(-.34f*x-.46f*y+.82f*z);
 float spec=145*sq(sq(sq(sq(hot))))+sq(1-z)*74+rim*rim*93;
 float lum=.32f+.78f*light+.18f*rim;
 if(!painted){lum+=shine*.54f+.26f*sq(2*z*x);spec+=shine*34;}
 else spec+=shine*14;
 U rand=i*2654435761u;rand=(rand^(rand>>16))*2246822519u;
 float grain=((int)(rand>>24)-128)*(painted?.083f:.035f);
 float add=(spec+grain)*shade;
 lum*=shade;
 if(active==ids[i]){lum*=1.14f;add+=10;}
 U R=clamp((((c>>16)&255)*lum+add)/255)*255,G=clamp((((c>>8)&255)*lum+add)/255)*255,B=clamp(((c&255)*lum+add*1.1f)/255)*255;
 pixels[i]=0xff000000|(B<<16)|(G<<8)|R;
 }
}
