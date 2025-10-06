#version 330 core
out vec4 frag_color;
in vec2 tex_coords;
in vec3 position;
in vec3 normal;
uniform vec3 camera_pos;
uniform samplerCube skybox;

void main()
{
    vec3 water_color = vec3(0.0, 0.4, 0.7);
	float ratio = 1.00 / 1.33; 
    vec3 N = normalize(normal);
    vec3 I = normalize(position - camera_pos);

    vec3 R_refract = refract(I, N, ratio);

    if (length(R_refract) < 0.001)
    {
        R_refract = reflect(I, N);
    }

    vec3 R_reflect = reflect(I, N);

    float cos_theta = max(dot(-I, N), 0.0);
    float fresnel = pow(1.0 - cos_theta, 5.0);
    fresnel = mix(0.15, 1.0, fresnel); 

    vec3 refract_color = texture(skybox, R_refract).rgb;
    vec3 reflect_color = texture(skybox, R_reflect).rgb;
    reflect_color *= 0.8;

    vec3 final_color = mix(refract_color, reflect_color, fresnel);
    final_color = mix(final_color, water_color, 0.5);

    frag_color = vec4(final_color, 1.0);
}